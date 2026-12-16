/* Data: Direktori alat AI untuk pembangun. [kat, nama, url, huraian, harga, tag, nota] */
window.DIR = {
  cats: [['kod', 'Pembantu kod AI'], ['bina', 'Pembina app dengan AI'], ['reg', 'Registri skill, agent & MCP'], ['mcp', 'Pelayan MCP berguna'], ['rekaai', 'Reka bentuk & UI dengan AI'], ['model', 'Model & API AI'], ['asas', 'Belajar konsep']],
  items: [
    ['kod', 'Claude Code', 'https://www.anthropic.com/claude-code', 'Ejen pengekodan Anthropic yang berjalan dalam terminal dan IDE: membaca projek, menyunting fail, menjalankan arahan dan ujian. Boleh dilanjutkan dengan skill, agent, hook, MCP dan plugin.', 'F', ['terminal', 'agentic', 'Anthropic'], 'Perlu langganan atau kunci API.'],
    ['kod', 'Cursor', 'https://cursor.com', 'Editor kod berasaskan VS Code dengan sembang, suntingan berbilang fail dan ejen terbina dalam.', 'F', ['IDE', 'agentic']],
    ['kod', 'Windsurf', 'https://windsurf.com', 'IDE AI dengan mod ejen yang memahami konteks projek.', 'F', ['IDE']],
    ['kod', 'GitHub Copilot', 'https://github.com/features/copilot', 'Pelengkapan kod, sembang dan mod ejen dalam VS Code, JetBrains dan GitHub. Ada pelan percuma terhad; pelajar boleh mohon akses percuma.', 'F', ['IDE', 'GitHub'], 'Semak syarat pelajar GitHub Education.'],
    ['kod', 'Gemini CLI', 'https://github.com/google-gemini/gemini-cli', 'Ejen terminal sumber terbuka daripada Google dengan peringkat percuma dengan akaun Google (ada had kadar).', 'F', ['terminal', 'sumber terbuka']],
    ['kod', 'OpenAI Codex CLI', 'https://github.com/openai/codex', 'Ejen pengekodan terminal daripada OpenAI, sumber terbuka.', 'F', ['terminal', 'sumber terbuka']],
    ['kod', 'Cline', 'https://cline.bot', 'Ejen pengekodan sumber terbuka dalam VS Code; guna kunci API model pilihan sendiri.', 'P', ['VS Code', 'bawa kunci sendiri']],
    ['kod', 'Aider', 'https://aider.chat', 'Pasangan pengaturcara AI dalam terminal yang menyunting kod dan membuat commit Git.', 'P', ['terminal', 'Git']],
    ['kod', 'Continue', 'https://www.continue.dev', 'Pembantu kod sumber terbuka untuk VS Code/JetBrains; boleh guna model setempat.', 'P', ['IDE', 'model setempat']],
    ['kod', 'Google Antigravity', 'https://antigravity.google', 'IDE berasaskan ejen daripada Google yang menggunakan model Gemini.', 'F', ['IDE', 'Gemini'], 'Semak pelan dan had penggunaan semasa.'],

    ['bina', 'v0 (Vercel)', 'https://v0.dev', 'Jana UI React/Tailwind daripada prompt dan gambar, kemudian eksport atau lancarkan.', 'F', ['UI', 'React']],
    ['bina', 'Bolt.new', 'https://bolt.new', 'Bina dan jalankan app penuh dalam pelayar daripada prompt.', 'F', ['full-stack']],
    ['bina', 'Lovable', 'https://lovable.dev', 'Bina app web daripada perbualan, bersambung ke GitHub dan Supabase.', 'F', ['full-stack']],
    ['bina', 'Replit Agent', 'https://replit.com', 'Persekitaran kod dalam pelayar dengan ejen yang membina dan melancarkan app.', 'F', ['IDE awan']],
    ['bina', 'Claude Artifacts', 'https://claude.ai', 'Bina halaman, alat kecil dan demo interaktif terus dalam sembang.', 'F', ['prototaip']],

    ['reg', 'aitmpl.com (Claude Code Templates)', 'https://aitmpl.com', 'Katalog dan CLI sumber terbuka untuk menemui, menyemak dan memasang komponen Claude Code: agent, arahan, skill, hook, konfigurasi MCP, tetapan dan plugin (ribuan entri).', 'P', ['skill', 'agent', 'MCP', 'hook', 'CLI'], 'Setiap komponen sumbangan komuniti dengan lesen masing-masing. Baca kandungan penuh sebelum pasang.'],
    ['reg', 'Skills.sh', 'https://skills.sh', 'Direktori skill ejen yang boleh dipasang dengan satu arahan (npx skills add …).', 'P', ['skill']],
    ['reg', 'Repositori skill rasmi Anthropic', 'https://github.com/anthropics/skills', 'Contoh skill rasmi dan format SKILL.md untuk Claude.', 'P', ['skill', 'rasmi']],
    ['reg', 'Registri MCP rasmi', 'https://registry.modelcontextprotocol.io', 'Daftar rasmi pelayan MCP yang boleh ditemui oleh klien.', 'P', ['MCP', 'rasmi']],
    ['reg', 'Smithery', 'https://smithery.ai', 'Pasaran pelayan MCP dan skill dengan pemasangan mudah.', 'F', ['MCP']],
    ['reg', 'awesome-mcp-servers', 'https://github.com/punkpeye/awesome-mcp-servers', 'Senarai pilihan komuniti bagi pelayan MCP mengikut kategori.', 'P', ['MCP', 'senarai']],
    ['reg', 'awesome-claude-code', 'https://github.com/hesreallyhim/awesome-claude-code', 'Senarai pilihan arahan, aliran kerja dan alat untuk Claude Code.', 'P', ['senarai']],
    ['reg', 'Dokumentasi shadcn MCP & registri', 'https://ui.shadcn.com/docs/mcp', 'Cara pembantu AI menyemak imbas dan memasang komponen daripada mana-mana registri yang serasi dengan shadcn.', 'P', ['MCP', 'UI']],

    ['mcp', 'Playwright MCP', 'https://github.com/microsoft/playwright-mcp', 'Biarkan AI mengawal pelayar sebenar untuk menguji dan menyemak laman.', 'P', ['ujian', 'pelayar']],
    ['mcp', 'Chrome DevTools MCP', 'https://github.com/ChromeDevTools/chrome-devtools-mcp', 'Beri AI akses ke DevTools: konsol, rangkaian, prestasi.', 'P', ['nyahpepijat']],
    ['mcp', 'GitHub MCP Server', 'https://github.com/github/github-mcp-server', 'Urus repo, isu dan PR melalui AI dengan token anda.', 'P', ['Git']],
    ['mcp', 'Context7', 'https://context7.com', 'Bekalkan dokumentasi pustaka versi terkini kepada AI supaya kod tidak menggunakan API lapuk.', 'F', ['dokumentasi']],
    ['mcp', 'Figma MCP', '', 'Beri AI konteks reka bentuk daripada fail Figma untuk menjana UI yang tepat.', 'F', ['reka bentuk']],
    ['mcp', 'Supabase MCP', 'https://supabase.com/docs/guides/getting-started/mcp', 'Urus pangkalan data dan projek Supabase melalui AI.', 'F', ['pangkalan data']],
    ['mcp', 'Filesystem & Fetch (pelayan rujukan)', 'https://github.com/modelcontextprotocol/servers', 'Repositori pelayan MCP rujukan rasmi: fail, fetch, Git, memori dan lain-lain.', 'P', ['rujukan']],

    ['rekaai', 'Stitch (Google)', 'https://stitch.withgoogle.com', 'Jana reka bentuk UI daripada prompt dan eksport ke Figma atau kod.', 'F', ['UI', 'Google']],
    ['rekaai', 'Figma Make', 'https://www.figma.com/make/', 'Bina prototaip berfungsi daripada prompt dalam Figma.', 'F', ['prototaip']],
    ['rekaai', 'Galileo / Uizard', 'https://www.uizard.io', 'Jana skrin UI daripada teks atau lakaran.', 'F', ['UI']],

    ['model', 'Anthropic API', 'https://docs.claude.com', 'Dokumentasi API Claude untuk membina app dan ejen sendiri.', 'B', ['API']],
    ['model', 'Gemini API (Google AI Studio)', 'https://aistudio.google.com', 'Ada peringkat percuma dengan had kadar untuk eksperimen.', 'K', ['API', 'percuma terhad']],
    ['model', 'OpenRouter', 'https://openrouter.ai', 'Satu API untuk banyak model; ada beberapa model berlabel percuma.', 'K', ['API', 'agregator'], 'Model percuma ada had dan boleh berubah.'],
    ['model', 'Groq', 'https://groq.com', 'Inferens sangat pantas untuk model terbuka; ada peringkat percuma terhad.', 'K', ['API']],
    ['model', 'Hugging Face', 'https://huggingface.co', 'Hab model, set data dan Spaces sumber terbuka.', 'F', ['model', 'komuniti']],
    ['model', 'Ollama', 'https://ollama.com', 'Jalankan model bahasa terbuka di komputer sendiri; tiada bayaran API.', 'P', ['setempat'], 'Prestasi bergantung pada perkakasan.'],
    ['model', 'Cloudflare Workers AI', 'https://developers.cloudflare.com/workers-ai/', 'Jalankan model terhoskan di rangkaian Cloudflare; ada peruntukan percuma harian.', 'F', ['API', 'edge']],

    ['asas', 'Apa itu Skill?', 'https://docs.claude.com/en/docs/claude-code/skills', 'Folder arahan (SKILL.md) yang dimuatkan bila relevan supaya AI menjalankan tugas tertentu dengan cara yang sama setiap kali.', 'P', ['konsep']],
    ['asas', 'Apa itu MCP?', 'https://modelcontextprotocol.io', 'Protokol terbuka untuk menyambungkan AI ke alat dan data luar (pangkalan data, fail, API) secara piawai.', 'P', ['konsep']],
    ['asas', 'Apa itu Hook & Agent?', 'https://docs.claude.com/en/docs/claude-code/overview', 'Hook menjalankan arahan automatik pada peristiwa tertentu; sub-agent ialah pembantu khusus dengan konteks berasingan.', 'P', ['konsep']],
    ['asas', 'Keselamatan memasang alat AI', '', 'Skill, hook dan MCP boleh menjalankan arahan dan membaca fail anda. Bacalah kandungannya, pasang daripada sumber yang dipercayai, beri akses minimum, jangan masukkan kunci API dalam repo awam dan semak apa yang dibenarkan sebelum menjalankan.', 'P', ['keselamatan'], 'Anggap setiap komponen komuniti sebagai kod pihak ketiga.']
  ]
};
