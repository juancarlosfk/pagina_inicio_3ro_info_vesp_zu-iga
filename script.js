document.addEventListener("DOMContentLoaded", () => {
    
    // 1. DATA GENERAL DE VEHÍCULOS Y ACCESORIOS (Fichas Técnicas completas)
    const vehiculosDataset = [
        // --- MOTOS ---
        {
            id: 1,
            tipo: "moto",
            nombre: "Honda XR 190L 2.0",
            descripcion: "Motor PGM-FI y diseño off-road renovado listo para cualquier aventura.",
            precio: "$4.800",
            imagen: "CRF 2026.jpg",
            specs: { "Año": "2026", "Cilindrada": "184 cc", "Motor": "Monocilíndrico 4T OHC Inyección", "Transmisión": "5 velocidades", "Frenos": "Disco delantero / Tambor posterior" }
        },
        {
            id: 2,
            tipo: "moto",
            nombre: "CRF 110F Trail",
            descripcion: "Ideal para iniciar en el mundo Off-Road con control total.",
            precio: "$4.200",
            imagen: "CRF 2026.jpg",
            specs: { "Año": "2025", "Cilindrada": "109 cc", "Motor": "Monocilíndrico 4T SOHC", "Transmisión": "4 marchas (Embrague Auto)", "Frenos": "Tambor expandible delantero/trasero" }
        },
        {
            id: 3,
            tipo: "moto",
            nombre: "NC750X Travel",
            descripcion: "Dominio absoluto sobre el asfalto y caminos alternativos.",
            precio: "$16.500",
            imagen: "images (5).jpg",
            specs: { "Año": "2026", "Cilindrada": "745 cc", "Motor": "Bicilíndrico paralelo 8V SOHC", "Transmisión": "Automática DCT 6 velocidades", "Frenos": "Disco Hidráulico con ABS dual" }
        },
        {
            id: 4,
            tipo: "moto",
            nombre: "GN 125 Classic",
            descripcion: "Fiabilidad histórica con un estilo retro imbatible para el día a día.",
            precio: "$2.400",
            imagen: "images (4).jpg",
            specs: { "Año": "2025", "Cilindrada": "124 cc", "Motor": "Monocilíndrico refrigerado por aire", "Transmisión": "Manual de 5 velocidades", "Frenos": "Disco delantero / Tambor trasero" }
        },
        {
            id: 5,
            tipo: "moto",
            nombre: "XR 250 Tornado Black",
            descripcion: "Potencia dual-purpose vestida de un negro agresivo de fábrica.",
            precio: "$6.100",
            imagen: "images (3).jpg",
            specs: { "Año": "2026", "Cilindrada": "249 cc", "Motor": "Monocilíndrico 4T DOHC", "Transmisión": "Manual de 6 velocidades", "Frenos": "Disco hidráulico / Tambor posterior" }
        },
        {
            id: 6,
            tipo: "moto",
            nombre: "XR 250 Tornado Rally",
            descripcion: "El clásico de los terrenos difíciles con el ADN competitivo rojo.",
            precio: "$5.950",
            imagen: "images (2).jpg",
            specs: { "Año": "2025", "Cilindrada": "249 cc", "Motor": "Monocilíndrico 4T DOHC 4 Válvulas", "Transmisión": "Manual de 6 velocidades", "Frenos": "Disco ventilado delantero" }
        },
        {
            id: 7,
            tipo: "moto",
            nombre: "XTZ 125 Enduro",
            descripcion: "Ligera, ágil y lista para sortear cualquier obstáculo urbano o rural.",
            precio: "$3.800",
            imagen: "images (1).jpg",
            specs: { "Año": "2026", "Cilindrada": "124 cc", "Motor": "Monocilíndrico 4T SOHC enfriado por aire", "Transmisión": "Manual de 5 velocidades", "Frenos": "Disco delantero / Tambor" }
        },

        // --- CUATRICICLOS ---
        {
            id: 8,
            tipo: "quad",
            nombre: "TRX 250 Fourtrax",
            descripcion: "Cuatriciclo utilitario y recreativo robusto preparado para faenas exigentes.",
            precio: "$8.900",
            imagen: "images.jpg",
            specs: { "Año": "2025", "Cilindrada": "229 cc", "Motor": "Monocilíndrico longitudinal OHV", "Transmisión": "Manual de 5 marchas con reversa", "Frenos": "Doble disco delantero" }
        },
        {
            id: 9,
            tipo: "quad",
            nombre: "Raptor 700R Sport",
            descripcion: "El rey indiscutible de las dunas y circuitos deportivos extremos.",
            precio: "$14.500",
            imagen: "mt07_2025_2-375x258.jpg",
            specs: { "Año": "2026", "Cilindrada": "686 cc", "Motor": "Monocilíndrico 4T 4V Inyección", "Transmisión": "5 velocidades con reversa", "Frenos": "Discos hidráulicos en las 4 ruedas" }
        },

        // --- ACCESORIOS ---
        {
            id: 10,
            tipo: "accesorio",
            nombre: "Maleta Estanca SHAD Zulupack 138L",
            descripcion: "Bolso de viaje impermeable de gran capacidad para expediciones.",
            precio: "$185",
            imagen: "026bc4fd-4e1d-4612-9666-0ea0fd5bb1dc.jpg",
            specs: { linea1: "Año: 2026", linea2: "Uso: Viaje largo / Expedición", linea3: "Capacidad: 138 Litros", linea4: "Material: PVC 420D Waterproof", linea5: "Sujeción: Correas rápidas / Mochila" }
        },
        {
            id: 11,
            tipo: "accesorio",
            nombre: "Bolso de Tanque Moto-X con Visor",
            descripcion: "Bolso compacto sobretanque con porta smartphone táctil integrado.",
            precio: "$65",
            imagen: "5289a2c8-40c8-402a-85e0-0e3dbe00b6ff.png",
            specs: { linea1: "Año: 2025", linea2: "Uso: Urbano / Rutas cortas", linea3: "Visor: Ventana transparente táctil", linea4: "Sujeción: Correaje reinforced", linea5: "Propiedad: Repelente al agua" }
        },
        {
            id: 12,
            tipo: "accesorio",
            nombre: "Bolso Estanque SHAD SL20",
            descripcion: "Bolso expandible para tanque con soporte para tablet o mapa.",
            precio: "$120",
            imagen: "b17d83ce-b15e-4aaa-ac4c-2b0eeecdba7d.jpg",
            specs: { linea1: "Año: 2026", linea2: "Uso: Turismo / Touring", linea3: "Capacidad: Expandible 15L a 20L", linea4: "Sujeción: Base magnética o correas", linea5: "Incluye: Cubierta de lluvia" }
        },
        {
            id: 13,
            tipo: "accesorio",
            nombre: "Top Case de Aluminio + Soporte",
            descripcion: "Baúl rígido para aventura extrema con base y anclaje reforzado.",
            precio: "$290",
            imagen: "10a44ae7-401c-428c-88de-f35d48df4f75.png",
            specs: { linea1: "Año: 2026", linea2: "Uso: Carga pesada / Aventura Trail", linea3: "Material: Aluminio de alta resistencia", linea4: "Seguridad: Cierre con llave", linea5: "Incluye: Soporte tubular y base" }
        },
        {
            id: 14,
            tipo: "accesorio",
            nombre: "Casco HJC Matte Black",
            descripcion: "Diseño aerodinámico y acabado negro mate elegante de alto impacto.",
            precio: "$195",
            imagen: "b5f8c77a-48ed-4964-be5d-068aa3c70391.jpg",
            specs: { linea1: "Año: 2025", linea2: "Uso: Carretera / Ciudad", linea3: "Tipo: Integral aerodinámico", linea4: "Certificación: ECE / DOT Aprobado", linea5: "Interior: Removible y lavable" }
        },
        {
            id: 15,
            tipo: "accesorio",
            nombre: "Casco LS2 Rapid Solid Black",
            descripcion: "Casco integral liviano perfecto para trayectos urbanos y ruta.",
            precio: "$140",
            imagen: "0105875f-7c88-42d7-a737-ea06f159d4dc.jpg",
            specs: { linea1: "Año: 2025", linea2: "Uso: Urbano / Diario", linea3: "Material: Termoplástico HPTT", linea4: "Visor: Cristalino con liberación rápida", linea5: "Cierre: Micrométrico de seguridad" }
        },
        {
            id: 16,
            tipo: "accesorio",
            nombre: "Casco Off-Road Honda SM5 Alpinestars",
            descripcion: "Casco de motocross profesional con gráficos oficiales Honda.",
            precio: "$310",
            imagen: "587dabbe-46fb-42d4-b440-2124ada41f51.png",
            specs: { linea1: "Año: 2026", linea2: "Uso: Motocross / Enduro / Off-Road", linea3: "Protección: Sistema MIPS integrado", linea4: "Calota: Polímero thermo-inject", linea5: "Edición: Honda Racing Official" }
        },
        {
            id: 17,
            tipo: "accesorio",
            nombre: "Casco Honda Red Sport Line",
            descripcion: "Casco integral de alta visibilidad con acabado brillante en rojo Honda.",
            precio: "$160",
            imagen: "f5554c46-aa43-4763-b3bd-82acc9bb941a.jpg",
            specs: { linea1: "Año: 2025", linea2: "Uso: Deportivo / Sport", linea3: "Visor: Transparente UV400", linea4: "Ajuste: Almohadillas ergonómicas", linea5: "Certificación: DOT Aprobado" }
        },
        {
            id: 18,
            tipo: "accesorio",
            nombre: "Casco Team Suzuki White Edition",
            descripcion: "Casco deportivo con gráfica oficial Suzuki Team e írido azul.",
            precio: "$180",
            imagen: "1f0d2196-14af-4cd3-a9d4-9f844b00ca6d.png",
            specs: { linea1: "Año: 2026", linea2: "Uso: Pista / Sport / Touring", linea3: "Visor: Iridium Azul espejado", linea4: "Aerodinámica: Spoiler trasero integrado", linea5: "Edición: Team Suzuki Since 1909" }
        },
        {
            id: 19,
            tipo: "accesorio",
            nombre: "Casco Team Suzuki Dark Edition",
            descripcion: "Estilo racing agresivo en tonos oscuros con la gráfica oficial de fábrica.",
            precio: "$180",
            imagen: "34851cd9-86a8-4b49-b87b-5fd5063a94fc.png",
            specs: { linea1: "Año: 2026", linea2: "Uso: Deportivo / Nocturno / Ruta", linea3: "Visor: Humo Oscuro / Anti-glare", linea4: "Certificación: DOT / FMVSS 218", linea5: "Cierre: Hebilla de ajuste rápido" }
        }
    ];

    // 2. DATA DEL SLIDER SUPERIOR (HERO)
    const sliderData = [
        { subtitle: "LINEA DEPORTIVA SUPREMA", title: "NINJA H2R", price: "$55.000", imgSrc: "images (6).jpg", specs: ["Año: 2026", "Cilindrada: 998 cc", "Motor: Sobrealimentado 4 cil.", "Potencia: 310 HP", "Frenos: Brembo Stylema ABS"] },
        { subtitle: "MAXI TRAIL ADVENTURE", title: "MULTISTRADA V4S", price: "$34.900", imgSrc: "images.jpg", specs: ["Año: 2025", "Cilindrada: 1158 cc", "Motor: V4 Granturismo", "Potencia: 170 HP", "Frenos: Doble disco ABS Cornering"] },
        { subtitle: "HYPER NAKED EVOLUTION", title: "YAMAHA MT-07", price: "$11.800", imgSrc: "mt07_2025_2-375x258.jpg", specs: ["Año: 2025", "Cilindrada: 689 cc", "Motor: Bicilíndrico CP2", "Potencia: 73.4 HP", "Frenos: Doble disco delantero ABS"] },
        { subtitle: "TRAIL DE AVENTURA DIARIA", title: "NC750X SPORT", price: "$16.500", imgSrc: "images (5).jpg", specs: ["Año: 2026", "Cilindrada: 745 cc", "Motor: Bicilíndrico paralelo", "Potencia: 58 HP", "Transmisión: Automática DCT"] }
    ];

    // ELEMENTOS DEL DOM
    const catalogGrid = document.getElementById("catalog-grid");
    const catalogoTitulo = document.getElementById("catalogo-titulo");
    const filterMotosBtn = document.getElementById("filter-motos");
    const filterQuadsBtn = document.getElementById("filter-quads");
    const filterAccesoriosBtn = document.getElementById("filter-accesorios");
    const navModelosTop = document.getElementById("nav-modelos-top");

    const heroSubtitle = document.getElementById('hero-subtitle');
    const heroTitle = document.getElementById('hero-title');
    const heroPrice = document.getElementById('hero-price');
    const sliderImg = document.getElementById('slider-img');
    const heroSpecsList = document.getElementById('hero-specs-list');
    const dots = document.querySelectorAll('.dot');

    // HELPER: Genera la lista HTML de Ficha Técnica dinámicamente
    function generarSpecsHTML(specs) {
        let itemsHtml = "";
        for (const [key, value] of Object.entries(specs)) {
            if (key.startsWith("linea")) {
                itemsHtml += `<li>${value}</li>`;
            } else {
                itemsHtml += `<li><strong>${key}:</strong> ${value}</li>`;
            }
        }
        return itemsHtml;
    }

    // 3. FUNCIÓN PARA PINTAR LAS TARJETAS DEL CATÁLOGO EN BASE A UN FILTRO
    function renderCatalogo(categoria) {
        if (!catalogGrid) return;
        catalogGrid.innerHTML = "";
        
        const filtrados = vehiculosDataset.filter(v => categoria === "todos" || v.tipo === categoria);
        
        filtrados.forEach(vehiculo => {
            const card = document.createElement("div");
            card.className = "moto-card";
            card.innerHTML = `
                <div class="moto-img-wrapper">
                    <img src="${vehiculo.imagen}" alt="${vehiculo.nombre}">
                    <div class="moto-specs-overlay">
                        <h4>Especificaciones</h4>
                        <ul>
                            ${generarSpecsHTML(vehiculo.specs)}
                        </ul>
                    </div>
                </div>
                <div class="moto-info">
                    <h3>${vehiculo.nombre}</h3>
                    <p class="moto-desc">${vehiculo.descripcion}</p>
                    <div class="moto-price">${vehiculo.precio}</div>
                </div>
            `;
            catalogGrid.appendChild(card);
        });
    }

    // 4. LÓGICA DE MANEJO DE FILTROS
    if (filterMotosBtn) {
        filterMotosBtn.addEventListener("click", () => {
            if (catalogoTitulo) catalogoTitulo.innerHTML = `MOTOS DESTACADAS <span style="color: #e50012;">VELOCE</span>`;
            renderCatalogo("moto");
        });
    }

    if (filterQuadsBtn) {
        filterQuadsBtn.addEventListener("click", () => {
            if (catalogoTitulo) catalogoTitulo.innerHTML = `CUATRICICLOS <span style="color: #e50012;">VELOCE</span>`;
            renderCatalogo("quad");
        });
    }

    if (filterAccesoriosBtn) {
        filterAccesoriosBtn.addEventListener("click", () => {
            if (catalogoTitulo) catalogoTitulo.innerHTML = `ACCESORIOS <span style="color: #e50012;">VELOCE</span>`;
            renderCatalogo("accesorio");
        });
    }

    if (navModelosTop) {
        navModelosTop.addEventListener("click", () => {
            if (catalogoTitulo) catalogoTitulo.innerHTML = `TODOS LOS MODELOS <span style="color: #e50012;">VELOCE</span>`;
            renderCatalogo("todos");
        });
    }

    // 5. MANEJO INTERACTIVO DEL SLIDER SUPERIOR (HERO)
    function renderHeroSpecs(index) {
        if (!heroSpecsList) return;
        heroSpecsList.innerHTML = '';
        sliderData[index].specs.forEach(spec => {
            const li = document.createElement('li');
            li.innerHTML = spec;
            heroSpecsList.appendChild(li);
        });
    }

    function updateSlider(index) {
        if (!sliderImg) return;
        sliderImg.style.opacity = '0';
        setTimeout(() => {
            if (heroSubtitle) heroSubtitle.textContent = sliderData[index].subtitle;
            if (heroTitle) heroTitle.textContent = sliderData[index].title;
            if (heroPrice) heroPrice.textContent = sliderData[index].price;
            sliderImg.src = sliderData[index].imgSrc;
            renderHeroSpecs(index);
            sliderImg.style.opacity = '1';
        }, 200);

        dots.forEach(d => d.classList.remove('active'));
        if (dots[index]) dots[index].classList.add('active');
    }

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            updateSlider(parseInt(dot.getAttribute('data-index')));
        });
    });

    // INICIALIZACIÓN POR DEFECTO AL CARGAR LA PÁGINA
    renderCatalogo("todos");
    renderHeroSpecs(0);
});