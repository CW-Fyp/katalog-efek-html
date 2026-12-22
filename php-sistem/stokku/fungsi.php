<?php
function stok(int $b): int { return (int)val('SELECT COALESCE(SUM(qty),0) FROM gerakan WHERE barang_id=?', [$b]); }
/* Satu-satunya pintu mengubah stok: lejar (ledger). Baki tidak boleh negatif; pelarasan wajib ada sebab. */
function gerak(int $b, string $jenis, int $qty, string $sebab = '', string $rujukan = ''): void {
    global $ME;
    if ($qty === 0) { throw new Ralat('Kuantiti tidak boleh 0.'); }
    if ($jenis === 'Laras' && $sebab === '') { throw new Ralat('Pelarasan stok wajib ada sebab.'); }
    if ($jenis === 'Masuk' && $qty < 0 || $jenis === 'Keluar' && $qty > 0) { throw new Ralat('Arah kuantiti tidak sepadan dengan jenis.'); }
    tx_segera(function () use ($b, $jenis, $qty, $sebab, $rujukan, $ME) {
        if (!row('SELECT 1 FROM barang WHERE id=?', [$b])) { throw new Ralat('Barang tidak dijumpai.'); }
        $baki = stok($b) + $qty; if ($baki < 0) { throw new Ralat('Stok tidak mencukupi (baki semasa ' . ($baki - $qty) . ').'); }
        q('INSERT INTO gerakan (barang_id,jenis,qty,baki,sebab,rujukan,user_id) VALUES (?,?,?,?,?,?,?)', [$b, $jenis, $qty, $baki, $sebab, $rujukan, $ME['id'] ?? null]);
    });
}
function no_po(int $id): string { return 'PO' . str_pad((string)$id, 5, '0', STR_PAD_LEFT); }
function jumlah_po(int $id): float { return (float)val('SELECT COALESCE(SUM(qty*harga),0) FROM po_item WHERE po_id=?', [$id]); }
/* Barang yang perlu dibeli: stok semasa <= minimum. Cadangan qty = sasaran - stok (sekurang-kurangnya 1). */
function perlu_beli(): array {
    $r = rows('SELECT b.*, p.nama pembekal, COALESCE((SELECT SUM(qty) FROM gerakan g WHERE g.barang_id=b.id),0) stok,
        COALESCE((SELECT SUM(pi.qty) FROM po_item pi JOIN po ON po.id=pi.po_id WHERE pi.barang_id=b.id AND po.status IN (\'Draf\',\'Dihantar\')),0) dalam_po
        FROM barang b LEFT JOIN pembekal p ON p.id=b.pembekal_id WHERE b.aktif=1');
    $o = []; foreach ($r as $b) { if ($b['stok'] + $b['dalam_po'] <= $b['min_stok']) { $b['cadang'] = max(1, ($b['sasaran'] ?: $b['min_stok'] * 2) - $b['stok'] - $b['dalam_po']); $o[] = $b; } }
    return $o;
}
