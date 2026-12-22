/* Data: Direktori pustaka komponen UI. Format: [kat, nama, url, huraian, harga, tag, nota] */
window.DIR = {
  cats: [['video', 'Disebut dalam video'], ['react', 'React (siap pakai)'], ['salin', 'Salin-tampal (shadcn)'], ['anim', 'Animasi & efek'], ['tw', 'Tailwind & CSS'], ['html', 'HTML/CSS biasa'], ['wc', 'Web Components'], ['dash', 'Dashboard & carta'], ['lain', 'Vue, Svelte & lain-lain'], ['reka', 'Sistem reka bentuk & Figma']],
  items: [
    ['video', 'beUI', 'https://beui.dev', 'Lebih 240 komponen React beranimasi dan 100 komponen React Native. Kod disalin ke projek anda melalui CLI shadcn.', 'P', ['React', 'React Native', 'Tailwind', 'Motion'], 'Pustaka utama percuma (lesen MIT). Koleksi beUI Pro dijual berasingan.'],
    ['video', 'Liquid Glass UI', 'https://liquidglass.onemorethink.dev', '21 komponen React berupa kaca cair yang membiaskan latar, dilukis dengan WebGL2. Ada sandaran CSS bila WebGL2 tiada.', 'P', ['React', 'WebGL2', 'shadcn'], 'Lesen MIT. Efeknya berat untuk GPU, jadi guna pada satu dua tempat sahaja.'],
    ['video', 'Transitions.dev', 'https://transitions.dev', '66 peralihan UI: menu, modal, tukar teks, lencana dan lain-lain. Boleh tapis versi CSS biasa atau React.', 'F', ['HTML/CSS', 'React', 'peralihan'], 'Sebahagian bertanda Pro. Versi CSS paling sesuai untuk laman HTML biasa.'],
    ['video', 'EvilCharts', 'https://evilcharts.com', 'Carta React beranimasi yang boleh disalin, dibina atas Recharts dan Apache ECharts.', 'P', ['React', 'carta', 'Tailwind'], 'Sumber terbuka. Laman utama tidak menyebut nama lesen; semak di GitHub.'],
    ['video', 'BoardUI', 'https://boardui.com', 'Sistem reka bentuk React dan Tailwind v4 untuk dashboard: 105 komponen termasuk 19 carta.', 'F', ['React', 'Tailwind v4', 'dashboard'], 'Pelan Starter percuma (MIT). Pro dibayar sekali.'],
    ['video', 'Bencho', 'https://bencho.dev', 'Lebih 200 blok React dan mikro-interaksi yang boleh diubah suai sebelum kodnya disalin.', 'F', ['React', 'mikro-interaksi', 'MCP'], 'Sebahagian blok dan bunyi percuma. Pro €99 setahun semasa disemak.'],
    ['video', 'Arc UI', 'https://uiarc.dev', '220 komponen dan 110 blok React beranimasi untuk shadcn dan Next.js.', 'F', ['React', 'Next.js', 'shadcn'], '122 komponen dan 15 blok percuma tanpa akaun. Arc Pro dibayar sekali.'],
    ['video', 'Kobra', 'https://kobra.systems', 'Lebih 120 komponen React dengan gerakan, bunyi, sokongan papan kekunci dan susun atur kanan ke kiri.', 'F', ['React', 'shadcn', 'bunyi'], '11 komponen percuma. Selebihnya dalam Kobra Pro.'],
    ['video', 'HorizonX', 'https://horizonx.so', 'Langganan kit UI, templat, shader dan mockup. Templat datang sebagai HTML/CSS atau kod rangka kerja, reka bentuk sebagai Figma.', 'B', ['HTML/CSS', 'React', 'Figma'], 'Bermula $24.99 sebulan semasa disemak. Boleh lihat-lihat percuma, muat turun perlu langganan.'],
    ['video', 'Aceternity UI', 'https://ui.aceternity.com', 'Pustaka komponen animasi untuk React + Tailwind + Motion. Terkenal dengan latar aurora, kad 3D, bento grid dan efek skrol untuk laman pendaratan.', 'F', ['React', 'Tailwind', 'Motion', 'landing page'], 'Ada komponen percuma salin-tampal, dan blok/templat Pro berbayar. Semak had lesen komersial di laman rasmi.'],
    ['video', 'ObsidianUI', 'https://peerlist.io/athrix/project/obsidianui--react-components-library', 'Pustaka komponen React (TypeScript, Next.js) dengan efek interaktif seperti sorotan video gaya Apple, butang anak panah dan teks muncul.', 'P', ['React', 'Next.js', 'MIT'], 'Menurut penyenaraian, sumber terbuka lesen MIT. Nama “Obsidian UI” juga dipakai projek lain (pustaka UI Roblox, plugin Obsidian): pastikan anda membuka yang betul.'],

    ['react', 'shadcn/ui', 'https://ui.shadcn.com', 'Komponen yang disalin terus ke dalam projek (bukan dipasang sebagai pakej), dibina atas Radix/Base UI + Tailwind. Anda memiliki kodnya sepenuhnya.', 'P', ['React', 'Tailwind', 'accessible'], 'Piawai de facto kini; banyak pustaka lain berpaksikan format registri shadcn.'],
    ['react', 'Radix UI', 'https://www.radix-ui.com', 'Primitif UI tanpa gaya (dialog, dropdown, tab, tooltip…) dengan kebolehcapaian dan papan kekunci yang betul. Anda tambah gaya sendiri.', 'P', ['React', 'headless', 'a11y']],
    ['react', 'React Aria Components', 'https://react-spectrum.adobe.com/react-aria/', 'Komponen tanpa gaya daripada Adobe dengan kebolehcapaian dan antarabangsaan (i18n) yang sangat mendalam.', 'P', ['React', 'headless', 'a11y', 'i18n']],
    ['react', 'Headless UI', 'https://headlessui.com', 'Komponen tanpa gaya daripada pasukan Tailwind (menu, dialog, tab, combobox). Sesuai dengan kelas Tailwind.', 'P', ['React', 'Vue', 'headless']],
    ['react', 'Material UI (MUI)', 'https://mui.com', 'Pustaka komponen React berasaskan Material Design, sangat lengkap termasuk jadual data dan pemilih tarikh.', 'F', ['React', 'Material', 'enterprise'], 'Teras percuma (MIT); komponen lanjutan seperti Data Grid mempunyai peringkat Pro.'],
    ['react', 'Chakra UI', 'https://chakra-ui.com', 'Komponen React yang mesra pemula dengan sistem gaya melalui prop dan tema mudah.', 'P', ['React', 'tema']],
    ['react', 'Mantine', 'https://mantine.dev', 'Pustaka React penuh: 100+ komponen, hook, borang, editor teks dan pemberitahuan. Dokumentasi sangat baik.', 'P', ['React', 'hooks', 'borang']],
    ['react', 'Ant Design', 'https://ant.design', 'Sistem reka bentuk korporat dengan komponen kaya (jadual, borang, pokok). Popular untuk sistem dalaman.', 'P', ['React', 'enterprise', 'admin']],
    ['react', 'HeroUI (dahulu NextUI)', 'https://www.heroui.com', 'Komponen React cantik berasaskan Tailwind dan React Aria dengan animasi halus.', 'P', ['React', 'Tailwind']],
    ['react', 'Park UI / Ark UI', 'https://ark-ui.com', 'Komponen tanpa gaya yang berfungsi merentas React, Vue dan Solid; Park UI menambah gaya di atasnya.', 'P', ['headless', 'multi-framework']],

    ['salin', 'Magic UI', 'https://magicui.design', 'Komponen animasi salin-tampal untuk React/Tailwind/Motion: carta kuasi, teks bersinar, marquee, bento, dsb.', 'P', ['React', 'animasi', 'landing page']],
    ['salin', 'React Bits', 'https://reactbits.dev', 'Koleksi besar komponen animasi dan latar interaktif; ada versi JS/TS dan CSS/Tailwind.', 'P', ['React', 'animasi', 'latar']],
    ['salin', '21st.dev', 'https://21st.dev', '21st.dev ialah direktori komponen React/Tailwind sumbangan komuniti (hero, borang, kad). Sesuai untuk mencari inspirasi dan menyalin.', 'F', ['direktori', 'React', 'Tailwind'], 'Setiap komponen ada pengarang dan lesen sendiri; semak sebelum guna.'],
    ['salin', 'Kibo UI', 'https://www.kibo-ui.com', 'Komponen komposit dan boleh diakses di atas shadcn/ui (kanban, papan carta, editor, dsb.).', 'P', ['React', 'shadcn']],
    ['salin', 'Direktori registri shadcn', 'https://ui.shadcn.com/docs/directory', 'Indeks rasmi registri sumber terbuka yang boleh dipasang melalui CLI shadcn: npx shadcn add @nama/komponen.', 'P', ['direktori', 'CLI']],

    ['anim', 'Motion (dahulu Framer Motion)', 'https://motion.dev', 'Pustaka animasi untuk React dan JavaScript biasa: gerak berasaskan fizik, animasi susun atur, gerak skrol.', 'P', ['animasi', 'React', 'JS']],
    ['anim', 'GSAP', 'https://gsap.com', 'Enjin animasi JavaScript paling berkuasa: garis masa, ScrollTrigger, SVG. Kini percuma digunakan (semak lesen terkini untuk plugin tertentu).', 'F', ['animasi', 'timeline', 'scroll']],
    ['anim', 'Animate.css', 'https://animate.style', 'Koleksi kelas animasi CSS siap pakai (bounce, fade, zoom, flip). Tambah kelas pada elemen sahaja.', 'P', ['CSS', 'animasi']],
    ['anim', 'AOS (Animate On Scroll)', 'https://michalsnik.github.io/aos/', 'Animasi muncul semasa skrol dengan atribut data-aos. Sangat mudah untuk laman statik.', 'P', ['skrol', 'HTML']],
    ['anim', 'Lottie / LottieFiles', 'https://lottiefiles.com', 'Main semula animasi vektor JSON ringan di web. Ada pustaka animasi percuma.', 'F', ['animasi', 'JSON']],
    ['anim', 'Hover.css', 'https://ianlunn.github.io/Hover/', 'Koleksi efek hover CSS (butang, ikon, pautan).', 'P', ['CSS', 'hover']],
    ['anim', 'Auto-Animate', 'https://auto-animate.formkit.com', 'Satu baris kod menganimasikan tambah/buang/susun semula elemen dalam senarai secara automatik.', 'P', ['JS', 'senarai']],

    ['tw', 'Tailwind CSS', 'https://tailwindcss.com', 'Kerangka CSS “utility-first”: gaya ditulis terus melalui kelas pendek.', 'P', ['CSS', 'utility']],
    ['tw', 'daisyUI', 'https://daisyui.com', 'Pemalam Tailwind dengan kelas komponen seperti btn, card, modal dan 30+ tema. Tiada JS diperlukan.', 'P', ['Tailwind', 'tema']],
    ['tw', 'Flowbite', 'https://flowbite.com', 'Komponen Tailwind (HTML + JS kecil) termasuk jadual, borang, dan templat. Ada blok Pro.', 'F', ['Tailwind', 'HTML']],
    ['tw', 'Preline UI', 'https://preline.co', 'Komponen Tailwind dengan JS ringan; banyak contoh bahagian laman.', 'F', ['Tailwind']],
    ['tw', 'Tailwind UI → Tailwind Plus', 'https://tailwindui.com', 'Komponen dan templat rasmi daripada pencipta Tailwind.', 'B', ['Tailwind', 'rasmi'], 'Berbayar; berguna sebagai rujukan kualiti reka bentuk.'],
    ['tw', 'Bootstrap', 'https://getbootstrap.com', 'Kerangka CSS/JS paling lama dan terbukti: grid, komponen, utiliti. Sesuai untuk papan pemuka cepat.', 'P', ['CSS', 'JS', 'grid']],
    ['tw', 'Open Props', 'https://open-props.style', 'Koleksi pemboleh ubah CSS (warna, bayang, ruang, animasi) sebagai asas sistem reka bentuk anda sendiri.', 'P', ['CSS', 'token']],

    ['html', 'Pico.css', 'https://picocss.com', 'CSS minimal yang menggayakan HTML semantik terus tanpa kelas. Sangat ringan.', 'P', ['CSS', 'minimal', 'tanpa kelas']],
    ['html', 'Bulma', 'https://bulma.io', 'Kerangka CSS sahaja (tiada JS), berasaskan flexbox dengan sintaks kelas mudah dibaca.', 'P', ['CSS', 'flexbox']],
    ['html', 'Water.css / Simple.css / MVP.css', 'https://watercss.kognise.dev', 'Fail CSS tunggal yang menjadikan HTML kosong nampak kemas serta-merta. Sesuai untuk prototaip dan dokumentasi.', 'P', ['CSS', 'prototaip']],
    ['html', 'Uiverse', 'https://uiverse.io', 'Komuniti elemen UI (butang, pemuat, kad, borang) dalam HTML/CSS atau Tailwind yang boleh disalin.', 'P', ['CSS', 'salin'], 'Setiap elemen ada pengarang; kebanyakannya MIT tetapi semak.'],
    ['html', 'CSS Buttons / CSS Loaders (loading.io, cssloaders.github.io)', 'https://cssloaders.github.io', 'Pemuat dan butang CSS tulen yang boleh disalin.', 'P', ['CSS', 'loader']],
    ['html', 'Every Layout', 'https://every-layout.dev', 'Corak susun atur CSS yang kukuh dan boleh digunakan semula; rujukan konsep (sebahagian berbayar).', 'F', ['CSS', 'layout']],

    ['wc', 'Web Awesome (dahulu Shoelace)', 'https://webawesome.com', 'Web Components berfungsi dengan mana-mana rangka kerja atau HTML biasa. Banyak komponen siap termasuk dialog dan pemilih warna.', 'F', ['Web Components', 'tanpa rangka kerja'], 'Ada peringkat percuma dan Pro.'],
    ['wc', 'Material Web', 'https://github.com/material-components/material-web', 'Web Components Material Design daripada Google (mod penyelenggaraan; semak status terkini).', 'P', ['Web Components', 'Material']],
    ['wc', 'Lit', 'https://lit.dev', 'Pustaka kecil untuk menulis Web Components sendiri dengan templat reaktif.', 'P', ['Web Components', 'Google']],

    ['dash', 'Tremor', 'https://www.tremor.so', 'Komponen React untuk papan pemuka dan carta berasaskan Tailwind.', 'P', ['React', 'carta', 'dashboard']],
    ['dash', 'Recharts', 'https://recharts.org', 'Carta React berasaskan SVG yang mudah dikomposisi.', 'P', ['React', 'carta']],
    ['dash', 'Tabler', 'https://tabler.io', 'Templat dan komponen papan pemuka sumber terbuka berasaskan Bootstrap, dengan ikon percuma.', 'P', ['HTML', 'admin']],
    ['dash', 'AdminLTE', 'https://adminlte.io', 'Templat panel admin Bootstrap yang lama dan stabil.', 'P', ['HTML', 'admin']],
    ['dash', 'TanStack Table', 'https://tanstack.com/table', 'Enjin jadual tanpa gaya untuk jadual data yang berkuasa (susun, tapis, halaman).', 'P', ['jadual', 'headless']],

    ['lain', 'Vuetify', 'https://vuetifyjs.com', 'Pustaka komponen Material untuk Vue.', 'P', ['Vue']],
    ['lain', 'PrimeVue / PrimeReact / PrimeNG', 'https://primevue.org', 'Keluarga komponen UI lengkap untuk Vue, React dan Angular.', 'P', ['Vue', 'React', 'Angular']],
    ['lain', 'shadcn-svelte', 'https://www.shadcn-svelte.com', 'Port shadcn untuk Svelte.', 'P', ['Svelte']],
    ['lain', 'Inspira UI', 'https://github.com/rahulv-official/inspira-ui', 'Port komuniti Vue untuk komponen bergaya Aceternity.', 'P', ['Vue', 'animasi']],
    ['lain', 'Angular Material', 'https://material.angular.io', 'Komponen Material rasmi untuk Angular.', 'P', ['Angular']],

    ['reka', 'Untitled UI', 'https://www.untitledui.com', 'Kit UI Figma dan pustaka React yang sangat besar. Ada versi percuma terhad.', 'F', ['Figma', 'React']],
    ['reka', 'Material Design 3', 'https://m3.material.io', 'Sistem reka bentuk Google: prinsip, komponen, token dan alat tema.', 'P', ['sistem reka bentuk']],
    ['reka', 'Carbon (IBM)', 'https://carbondesignsystem.com', 'Sistem reka bentuk korporat sumber terbuka dengan kod dan Figma.', 'P', ['sistem reka bentuk', 'enterprise']],
    ['reka', 'Polaris (Shopify)', 'https://polaris.shopify.com', 'Sistem reka bentuk Shopify: bahan rujukan yang sangat baik untuk UX e-dagang dan kandungan.', 'P', ['rujukan', 'UX']],
    ['reka', 'Apple HIG', 'https://developer.apple.com/design/human-interface-guidelines', 'Garis panduan reka bentuk Apple, rujukan untuk interaksi yang kemas.', 'P', ['rujukan']]
  ]
};
