const $ = (s) => document.querySelector(s),
  params = new URLSearchParams(location.search),
  es = params.get("lang") === "es",
  t = (a, b) => (es ? b : a),
  lang = t("en-US", "es-EC"),
  home = t("./", "?lang=es"),
  route = params.get("demo"),
  main = $("main");
const money = (n) =>
    new Intl.NumberFormat(lang, {
      style: "currency",
      currency: "USD",
      currencyDisplay: "narrowSymbol",
    }).format(n),
  num = (n) => n.toLocaleString(lang);
const link = (id) => home + (es ? "&" : "?") + "demo=" + id;
const names = {
  a: t("PDF to Excel", "De PDF a Excel"),
  b: t("Sales & Inventory", "Ventas e inventario"),
  c: t("Product Catalog Cleaning", "Limpieza de catálogo"),
  d: t("Automated Quotations", "Cotizaciones automáticas"),
};
const demo = Object.hasOwn(names, route) ? route : null;
const icon = (d) =>
  `<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const arrow = icon("M5 19 19 5M6 5h13v13"),
  down = icon("M12 4v16m-7-7 7 7 7-7");
const business = {"phone":"593998705047","email":"jaxdra31@gmail.com"};
const hire = `<a class="btn hire" href="#contact">${t("Get a quote", "Pedir cotización")}</a>`;
const subject = demo ? names[demo] : t("Project inquiry", "Consulta de proyecto");
const msg = encodeURIComponent(t("Hi Javier! I'd like a quote for ", "Hola, Javier. Me gustaría cotizar ") + (demo ? subject : "…"));
const channels = [
  business.phone && ["WhatsApp", "https://wa.me/" + business.phone + "?text=" + msg],
  business.email && [t("Email", "Correo"), "mailto:" + business.email + "?subject=" + encodeURIComponent(subject) + "&body=" + msg],
  ["Fiverr", "https://www.fiverr.com/javierchacha/convert-pdf-tables-to-excel-and-verify-your-data"]
].filter(Boolean);
const brand = `<a class="brand" href="${home}" translate="no"><img width="36" height="36" src="assets/mark.svg" alt="">Javier Chacha</a>`;
const independent = t(
  "Independent demo with synthetic data",
  "Demostración independiente con datos sintéticos",
);
const sections = {
  work: t("Projects", "Proyectos"),
  services: t("Services", "Servicios"),
  about: t("About", "Perfil"),
  faq: t("FAQ", "Preguntas"),
};
const other = new URLSearchParams(params);
other.set("lang", t("es", "en"));
document.documentElement.lang = t("en", "es");
if (es)
  $("meta[name=description]").content =
    "Explora las demostraciones de Javier Chacha de conversión PDF a Excel, inventario, limpieza de datos y cotizaciones desde Ecuador.";
document.title =
  (demo
    ? names[demo]
    : t("Excel & Data Automation", "Excel y automatización de datos")) +
  " | Javier Chacha";
$("header").innerHTML =
  `<a class="skip" href="#main">${t("Skip to content", "Saltar al contenido")}</a><div class="wrap head">${brand}<nav id="nav">${Object.entries(
    sections,
  )
    .map(([id, name]) => `<a href="${home}#${id}">${name}</a>`)
    .join(
      "",
    )}${demo ? '<a href="#contact">'+t("Contact","Contacto")+'</a>' : ""}</nav><div class="actions"><a class="lang" href="?${other}" aria-label="${t("EN / ES · Español", "ES / EN · English")}"><b>${t("EN", "ES")}</b> / ${t("ES", "EN")}</a>${hire}<button id="menu" aria-label="${t("Menu", "Menú")}" aria-expanded="false" aria-controls="nav">${icon("M3 6h18M3 12h18M3 18h18")}</button></div></div>`;
$("#menu").onclick = () => {
  const open = $("#nav").classList.toggle("open");
  $("#menu").setAttribute("aria-expanded", open);
  if (open) $("#nav a").focus();
};
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && $("#nav").classList.contains("open")) {
    $("#menu").click();
    $("#menu").focus();
  }
});
$("#nav").onclick = () => {
  $("#nav").classList.remove("open");
  $("#menu").setAttribute("aria-expanded", false);
};
$(".lang").onclick = (e) => {
  e.preventDefault();
  const u = new URL(location.href);
  u.searchParams.set("lang", t("es", "en"));
  location.assign(u);
};
$("footer").innerHTML = `<section class="wrap split" id="contact" tabindex="-1">
<h2>${t("Get a quote", "Pide tu cotización")}</h2><div>
<p>${t("Tell me what you need, how many pages or rows are involved and when you need it. I’ll confirm the price and delivery date.", "Cuéntame qué necesitas, cuántas páginas o filas tiene tu archivo y para cuándo lo quieres. Te confirmaré el precio y la fecha de entrega.")}</p>
<div class="actions" style="flex-wrap:wrap;gap:12px;margin:20px 0">${channels.map(([label,url],i)=>`<a class="btn ${i===0?'primary':''}" rel="noreferrer" href="${url}">${label}</a>`).join('')}</div>
<p style="font-size:16px;overflow-wrap:anywhere"><a href="mailto:${business.email}">${business.email}</a></p><small>${t("If we met on Fiverr, please keep messages and payments there.", "Si nos conocimos en Fiverr, mantengamos allí los mensajes y pagos.")}</small></div></section>
<div class="wrap head">${brand}<a href="#main">${t("Back to top","Volver arriba")}</a></div>`;
const summaries = t(
  [
    "Compare 800 rows with the original PDF and trace a $2 discrepancy.",
    "Explore a year of sales and check which products need restocking.",
    "Compare original values with corrections and inspect unresolved fields.",
    "Build a product quote, apply a discount and download the PDF.",
  ],
  [
    "Contrasta 800 filas con el PDF y localiza una diferencia de 2 USD.",
    "Explora un año de ventas y descubre qué productos reponer.",
    "Compara valores originales y correcciones y revisa los campos pendientes.",
    "Elige productos, aplica un descuento y descarga la proforma PDF.",
  ],
);
const cards = Object.keys(names)
  .map(
    (id, i) =>
      `<a class="project" href="${link(id)}"><div class="crop"><img src="assets/${id}${es ? "es" : ""}.webp" width="1280" height="769" loading="lazy" alt=""></div><h3>${names[id]}${arrow}</h3><p>${summaries[i]}</p></a>`,
  )
  .join("");
function landing() {
  const service = t(
    [
      [
        "PDF conversion",
        "Get an Excel table with original codes, page references and flagged differences.",
      ],
      [
        "Catalog cleanup",
        "Standardize product names, prices and categories. Keep a separate list of decisions that need your input.",
      ],
      [
        "Inventory reporting",
        "Track stock movements and see how each product contributes to sales.",
      ],
      [
        "Quote automation",
        "Turn a price list into itemized quotes with consistent discounts and totals.",
      ],
    ],
    [
      [
        "Conversión de PDF",
        "Recibe un Excel con los códigos originales, la página de origen y las diferencias marcadas.",
      ],
      [
        "Limpieza de catálogos",
        "Unifica nombres, precios y categorías. Recibe aparte las decisiones que requieren tu criterio.",
      ],
      [
        "Informes de inventario",
        "Controla movimientos y consulta el aporte de cada producto a las ventas.",
      ],
      [
        "Cotizaciones automáticas",
        "Convierte tu lista de precios en proformas con descuentos y totales coherentes.",
      ],
    ],
  );
  const faq = t(
    [
      [
        "Can you work with a scanned PDF?",
        "The example uses selectable text. Send a redacted sample so I can check readability before confirming the scope.",
      ],
      [
        "What happens when a total is wrong?",
        "I keep the printed amount alongside the calculation and flag the difference for your review.",
      ],
      [
        "How much will my project cost?",
        "Pricing depends on volume and layout. Tell me the page or row count, deadline and output format for a quote.",
      ],
      [
        "Are these client files?",
        "All four examples use synthetic records. You can try them without uploading any files.",
      ],
    ],
    [
      [
        "¿Trabajas con PDF escaneados?",
        "El ejemplo usa texto seleccionable. Envíame una muestra sin datos sensibles para comprobar la legibilidad antes de acordar el alcance.",
      ],
      [
        "¿Qué pasa si un importe está mal?",
        "Conservo el importe impreso junto al cálculo y marco la diferencia para tu revisión.",
      ],
      [
        "¿Cuánto costará mi proyecto?",
        "El precio depende del volumen y la complejidad. Indícame el número de páginas o filas, el plazo y el formato de entrega.",
      ],
      [
        "¿Son archivos de clientes?",
        "Los cuatro ejemplos usan registros sintéticos. Puedes probarlos sin subir archivos.",
      ],
    ],
  );
  main.innerHTML = `<section class="hero"><div class="wrap intro"><div><div class="available"><i></i>${t("Available for freelance work", "Disponible para proyectos freelance")}</div>
<h1>${t("Excel & data<br>automation", "Excel y<br>automatización")}<span>.</span></h1>
<p>${t("I’m Javier Chacha. I turn messy PDFs, spreadsheets and product lists into reliable data and practical business tools.", "Soy Javier Chacha. Transformo PDF, hojas de cálculo y catálogos desordenados en datos fiables y herramientas para tu negocio.")}</p>
<div class="actions"><a class="btn primary" href="#work">${t("Explore projects", "Ver proyectos")} ${down}</a>${hire}</div></div><img class="art" fetchpriority="high" width="620" height="500" src="assets/flow.svg" alt=""></div></section>
<section class="wrap work" id="work"><div class="line"><h2>${t("Selected projects", "Proyectos destacados")}</h2><p>${t("4 independent demos with synthetic data", "4 demos independientes con datos sintéticos")}</p></div><div class="projects">${cards}</div></section>
<section class="wrap split" id="services"><h2>${sections.services}</h2><div>${service.map(([a, b]) => `<article><h3>${a}</h3><p>${b}</p></article>`).join("")}</div></section>
<section class="process"><div class="wrap"><h2>${t("How we’ll work", "Cómo trabajaremos")}</h2><ol>${t(
    [
      "Share a redacted sample and your desired output.",
      "We agree on scope, price and deadline before work begins.",
      "I check the results against your source and deliver the files with review notes.",
    ],
    [
      "Comparte una muestra sin datos sensibles y el resultado deseado.",
      "Acordamos alcance, precio y fecha antes de empezar.",
      "Verifico el resultado con el original y entrego los archivos con notas de revisión.",
    ],
  )
    .map((x) => `<li>${x}</li>`)
    .join("")}</ol></div></section>
<section class="wrap split" id="about"><h2>${t("About Javier", "Sobre Javier")}</h2><div><p>${t("I’m Javier Chacha, a networks and telecommunications technologist based in Ecuador. I focus on Excel, data processing and inventory workflows. My goal is to make every figure easy to trace back to its source.", "Soy Javier Chacha, tecnólogo en Redes y Telecomunicaciones de Ecuador. Me especializo en Excel, procesamiento de datos e inventarios. Mi objetivo es que puedas rastrear cada cifra hasta su origen.")}</p></div></section>
<section class="wrap split" id="faq"><h2>${t("Common questions", "Preguntas frecuentes")}</h2><div>${faq.map(([q, a], i) => `<details id="q${i}"><summary>${q}</summary><p>${a}</p></details>`).join("")}</div></section>`;
  document.querySelectorAll("details").forEach((d) => {
    d.open = params.has(d.id);
    d.ontoggle = () => {
      if (d.open) params.set(d.id, 1);
      else params.delete(d.id);
      history.replaceState(
        null,
        "",
        location.pathname + "?" + params + location.hash,
      );
    };
  });
  if (location.hash)
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
const data = async (key) => (await fetch("data/" + key + ".json")).json();
function sync(state) {
  for (const [k, v] of Object.entries(state)) params.set(k, v);
  history.replaceState(null, "", "?" + params);
}
const options = (list, chosen) =>
  list
    .map(
      ([v, s]) =>
        `<option value="${v}" ${v == chosen ? "selected" : ""}>${s}</option>`,
    )
    .join("");
const pager = (page, count) =>
  `<button id="prev" aria-label="${t("Previous", "Anterior")}" ${page <= 1 ? "disabled" : ""}>‹</button><span>${page} / ${count}</span><button id="next" aria-label="${t("Next", "Siguiente")}" ${page >= count ? "disabled" : ""}>›</button>`;
function pages(cb) {
  for (const [id, n] of [
    ["prev", -1],
    ["next", 1],
  ])
    $("#" + id).onclick = () => {
      cb(n);
      ($("#" + id).disabled
        ? $(n === 1 ? "#prev" : "#next")
        : $("#" + id)
      ).focus({ preventScroll: true });
    };
}
function labelCells(cols, body) {
  let index = 0;
  return body.replace(
    /<td>/g,
    () => '<td data-label="' + cols[index++ % cols.length] + '">',
  );
}
const table = (cols, body) =>
  `<div class="scroll" tabindex="0" role="region" aria-label="${names[demo]}"><table><thead><tr>${cols.map((c) => `<th>${c}</th>`).join("")}</tr></thead><tbody>${labelCells(cols, body)}</tbody></table></div>`;
const join = (arr) => arr.join("");
const tr = (cells, cls = "") =>
  `<tr class="${cls}">${join(cells.map((x) => `<td>${x}</td>`))}</tr>`;
const all = t("All", "Todos");
const metrics = (items) =>
  `<div class="metrics">${join(items.map(([a, b]) => `<div>${a}<strong>${b}</strong></div>`))}</div>`;
const formatName = (x) =>
  es
    ? x.replace(
        /UTP cable|1 TB drive|DC adapter|IP camera|Tube|Cable duct|RJ45 connector|Junction box|Connectivity|Networking|Storage|Peripherals|Power|Video|USB-C Hub|Mesh Router|Portable SSD|Wireless Mouse|Docking Station|Mechanical Keyboard|Travel Charger|Battery Pack|Desktop Speaker|Webcam/g,
        (k) =>
          ({
            "UTP cable": "Cable UTP",
            "1 TB drive": "Disco de 1 TB",
            "DC adapter": "Adaptador DC",
            "IP camera": "Cámara IP",
            Tube: "Tubo",
            "Cable duct": "Canaleta",
            "RJ45 connector": "Conector RJ45",
            "Junction box": "Caja de paso",
            Connectivity: "Conectividad",
            Networking: "Redes",
            Storage: "Almacenamiento",
            Peripherals: "Periféricos",
            Power: "Energía",
            Video: "Vídeo",
            "USB-C Hub": "Concentrador USB-C",
            "Mesh Router": "Router de malla",
            "Portable SSD": "SSD portátil",
            "Wireless Mouse": "Ratón inalámbrico",
            "Docking Station": "Estación de acoplamiento",
            "Mechanical Keyboard": "Teclado mecánico",
            "Travel Charger": "Cargador de viaje",
            "Battery Pack": "Batería externa",
            "Desktop Speaker": "Altavoz de escritorio",
            Webcam: "Cámara web",
          })[k],
      )
    : x;

const pageNo = (max = 999, start = 1) =>
  Math.min(max, Math.max(1, parseInt(params.get("page")) || start));
const diff = (r) => Math.round(r[5] * 100) - r[3] * Math.round(r[4] * 100);
async function conversion() {
  const rows = await data("a");
  let page = pageNo(40, 17);
  $("#tool").innerHTML =
    `<div class="toolbar"><input type="search" spellcheck="false" name="code" id="search" autocomplete="off" aria-label="${t("Search by code", "Buscar por código")}" placeholder="${t("Search code", "Buscar código")} JD-0324…"><select name="filter" id="filter" aria-label="${t("Verification", "Verificación")}">${options(
      [
        ["all", t("All amounts", "Todos los importes")],
        ["diff", t("Differences", "Diferencias")],
        ["ok", t("Matched", "Correctos")],
      ],
      params.get("filter"),
    )}</select><a download href="data/Materials.pdf">PDF (ES) ${down}</a><a download href="data/Materials.xlsx">Excel (EN) ${down}</a></div><div id="results"></div>`;
  const q = $("#search"),
    filter = $("#filter");
  q.value = params.get("code") || "";
  function render(reset = false) {
    const filtered = rows.filter(
      (r) =>
        r[0].includes(q.value.trim().toUpperCase()) &&
        (filter.value === "all" ||
          Boolean(diff(r)) === (filter.value === "diff")),
    );
    const list = [...new Set(filtered.map((r) => r[2]))];
    if (reset || !list.includes(page)) page = list[0] || 1;
    sync({ page, code: q.value, filter: filter.value });
    const current = filtered.filter((r) => r[2] === page),
      bad = current.find(diff);
    $("#results").innerHTML = list.length
      ? `<div class="toolbar"><strong aria-live="polite">${filtered.length} ${t("records", "registros")}</strong><label>${t("PDF page", "Página PDF")} <select id="jump" name="page">${options(
          list.map((x) => [x, x]),
          page,
        )}</select></label><div class="pager">${pager(list.indexOf(page) + 1, list.length)}</div></div>
<div class="compare"><a href="pages/${page}.webp"><img width="595" height="842" src="pages/${page}.webp" alt="${t("Open Spanish source page", "Ampliar página original")} ${page}"></a><div><div class="notice ${bad ? "warn" : ""}">${bad ? `<b>${bad[0]}</b> · ${bad[3]} × ${money(bad[4])} = ${money(bad[3] * bad[4])} · ${t("Printed", "Impreso")} ${money(bad[5])} · <b>+${money(diff(bad) / 100)}</b>` : t("All visible amounts match.", "Todos los importes visibles coinciden.")}</div>${table(t(["Code", "Item", "Qty", "Unit", "Printed", "Calculated"], ["Código", "Producto", "Cant.", "Unitario", "Impreso", "Calculado"]), join(current.map((r) => tr([r[0], formatName(r[1]), r[3], money(r[4]), money(r[5]), money(r[3] * r[4])], diff(r) ? "warn" : ""))))}</div></div>`
      : `<p role="status">${t("No matches. Clear the code or change the filter.", "Sin resultados. Borra el código o cambia el filtro.")}</p>`;
    if (list.length) {
      $("#jump").onchange = (e) => {
        page = +e.target.value;
        render();
        $("#jump").focus();
      };
      pages((n) => {
        page = list[list.indexOf(page) + n];
        render();
      });
    }
  }
  q.oninput = filter.onchange = () => render(true);
  render();
}
async function dashboard() {
  const [products, sales, moves] = await Promise.all(["p", "s", "m"].map(data));
  const cats = ["all", ...new Set(products.map((r) => r[2]))],
    months = Array.from({ length: 12 }, (_, i) =>
      new Date(2025, i, 1).toLocaleDateString(lang, { month: "short" }),
    );
  let month = pageNo(12, 12);
  $("#tool").innerHTML =
    `<div class="toolbar"><label>${t("Category", "Categoría")} <select id="category" name="category">${options(
      cats.map((c) => [c, c === "all" ? all : formatName(c)]),
      params.get("cat"),
    )}</select></label><b>2025 · USD</b></div><div id="stats" aria-live="polite"></div><div class="chart"><h2>${t("Monthly sales", "Ventas mensuales")}</h2><div id="bars"></div><p>${t("Select a month to see cumulative sales and closing stock through that month.", "Elige un mes para ver las ventas acumuladas y el inventario al cierre de ese mes.")}</p></div><div id="stock"></div>`;
  const cat = $("#category");
  function render() {
    sync({ cat: cat.value, page: month });
    const ps = products.filter(
        (p) => cat.value === "all" || cat.value === p[2],
      ),
      ss = sales.filter((s) => ps.some((p) => p[0] === s[3]));
    const calc = (s) => s[5] * Math.round(s[6] * 100),
      date = (s) => +s[1].slice(5, 7);
    const totals = months.map(
      (_, i) =>
        ss.filter((s) => date(s) === i + 1).reduce((v, s) => v + calc(s), 0) /
        100,
    );
    const stock = ps
      .map((p) => [
        p,
        +p[4] +
          moves
            .filter((m) => m[2] === p[0] && date(m) <= month)
            .reduce((v, m) => v + +m[4], 0) -
          ss
            .filter((s) => s[3] === p[0] && date(s) <= month)
            .reduce((v, s) => v + +s[5], 0),
      ])
      .sort((a, b) => a[1] - b[1]);
    const peak = Math.max(1, ...stock.map((x) => x[1]));
    const issues = ss.filter(
      (s) => date(s) <= month && calc(s) !== Math.round(s[7] * 100),
    ).length;
    $("#stats").innerHTML = metrics([
      [
        t("Sales through ", "Ventas hasta ") + months[month - 1],
        money(totals.slice(0, month).reduce((v, s) => v + s, 0)),
      ],
      [t("Products", "Productos"), ps.length],
      [
        t("Units on hand", "Unidades en stock"),
        stock.reduce((v, s) => v + s[1], 0),
      ],
      [
        t("At or below minimum", "En el mínimo o menos"),
        stock.filter(([p, n]) => n <= +p[5]).length,
      ],
    ]);
    $("#bars").innerHTML = join(
      totals.map(
        (s, i) =>
          `<button aria-pressed="${i + 1 === month}" style="--h:${(s / Math.max(...totals)) * 76}%"><b>${money(s)}</b> <i></i>${months[i]}</button>`,
      ),
    );
    $("#bars")
      .querySelectorAll("button")
      .forEach(
        (b, i) =>
          (b.onclick = () => {
            month = i + 1;
            render();
            $("#bars [aria-pressed=true]").focus({ preventScroll: true });
          }),
      );
    $("#stock").innerHTML =
      `<p>${t("Sales use quantity × unit price. Differences from stated amounts", "Ventas según cantidad × precio unitario. Diferencias con los importes declarados")} · ${issues}</p>` +
      table(
        [
          "SKU",
          t("Product", "Producto"),
          t("Minimum", "Mínimo"),
          t("In stock", "En stock"),
        ],
        join(
          stock.map(([p, n]) =>
            tr([
              p[0],
              formatName(p[1]),
              p[5],
              '<span class="balance" style="--pct:' +
                Math.max(0, (n / peak) * 100) +
                '%">' +
                (n <= +p[5] ? t("Low · ", "Bajo · ") + n : n) +
                "</span>",
            ]),
          ),
        ),
      );
  }
  cat.onchange = render;
  render();
}
async function cleaning() {
  const issues = await data("c"),
    keys = [...new Set(issues.map((r) => r[3]))];
  const dict = {
    "Repeat SKU": "SKU repetido",
    "Ambiguous price": "Precio ambiguo",
    "Category alias": "Variante de categoría",
    "Name case": "Mayúsculas",
    "Price notation": "Formato de precio",
    "Brand alias": "Variante de marca",
    "Missing value": "Dato faltante",
    Spacing: "Espacios",
    "Unknown brand": "Marca desconocida",
    Category: "Categoría",
    Product: "Producto",
    "Warranty months": "Garantía en meses",
    Brand: "Marca",
  };
  const label = (x) => (es ? dict[x] || x : x);
  let page = pageNo();
  $("#tool").innerHTML =
    `<div class="toolbar"><label>${t("Issue", "Incidencia")} <select name="filter" id="filter">${options([["all", all], ...keys.map((k) => [k, label(k)])], params.get("filter"))}</select></label><label><input type="checkbox" name="review" id="review" ${params.get("review") === "true" ? "checked" : ""}> ${t("Needs review", "Por revisar")}</label></div><div id="results"></div>`;
  function render() {
    const filter = $("#filter").value,
      review = $("#review").checked;
    const rows = issues.filter(
        (r) =>
          (filter === "all" || r[3] === filter) &&
          (!review || r[6] === "Review"),
      ),
      count = Math.ceil(rows.length / 10),
      fixed = rows.filter((r) => r[6] === "Standardized").length;
    page = Math.min(page, count || 1);
    sync({ page, filter, review });
    $("#results").innerHTML =
      `<div aria-live="polite">${metrics([
        [t("Findings", "Hallazgos"), rows.length],
        [t("Standardized", "Normalizados"), fixed],
        [t("For review", "Por revisar"), rows.length - fixed],
      ])}</div>` +
      (count
        ? `<div class="pager">${pager(page, count)}</div>` +
          table(
            t(
              ["Line", "SKU", "Field", "Issue", "Original", "Normalized"],
              ["Fila", "SKU", "Campo", "Incidencia", "Original", "Normalizado"],
            ),
            join(
              rows
                .slice((page - 1) * 10, page * 10)
                .map((r) =>
                  tr([
                    r[0],
                    r[1],
                    label(r[2]),
                    label(r[3]),
                    `<code>${r[4] == null ? t("Empty", "Vacío") : String(r[4]).replaceAll(" ", "·")}</code>`,
                    r[6] === "Review"
                      ? `<em>${t("Review", "Revisar")}</em>`
                      : r[5],
                  ]),
                ),
            ),
          )
        : t(
            "No pending items. Remove the review filter.",
            "Sin pendientes. Desactiva el filtro de revisión.",
          ));
    if (count)
      pages((n) => {
        page += n;
        render();
      });
  }
  $("#filter").onchange = $("#review").onchange = () => {
    page = 1;
    render();
  };
  render();
}
async function quote() {
  const products = await data("p");
  const script = document.createElement("script");
  script.src = "assets/pdf.js";
  const ready = new Promise((ok) => {
    script.onload = () => ok(true);
    script.onerror = () => ok(false);
  });
  document.head.append(script);
  const product = t("Product", "Producto"),
    qty = t("Quantity", "Cantidad"),
    discount = t("Discount", "Descuento"),
    price = t("Unit price", "Precio unitario"),
    total = t("Total", "Total");
  const numeric = (id, value, min, max, label) =>
    `<input type="number" inputmode="numeric" autocomplete="off" aria-label="${label}" name="${id}" id="${id}" value="${Math.max(min, Math.min(max, parseInt(params.get(id) ?? value) || 0))}" min="${min}" max="${max}" required>`;
  const items = [0, 1, 2];
  $("#tool").innerHTML =
    `<div class="bill"><div><h2>${t("Line items", "Detalle de productos")}</h2><p>${t("Use 0 to omit a line. Prices in USD.", "Usa 0 para omitir una línea. Precios en USD.")}</p>${join(
      items.map(
        (i) =>
          `<div class="item"><label>${product} ${i + 1}<select name="product${i}" id="p${i}">${options(
            products.map((p, j) => [j, formatName(p[1])]),
            params.get("p" + i) ?? i,
          )}</select></label><label>${qty}${numeric("n" + i, [2, 1, 1][i], 0, 999, qty + " " + (i + 1))}</label><span id="line${i}"></span></div>`,
      ),
    )}</div><aside><h2>${t("Summary", "Resumen")}</h2><label>${discount} (%) ${numeric("off", 5, 0, 100, discount)}</label><div id="cost" aria-live="polite"></div><button class="btn primary" id="save">${t("Download PDF", "Descargar PDF")} ${down}</button></aside></div>`;
  function recalc() {
    const list = items.map((i) => {
      const p = products[$("#p" + i).value],
        n = +$("#n" + i).value,
        c = Math.round(p[6] * 100);
      $("#line" + i).innerHTML =
        money(c / 100) +
        " × " +
        n +
        "<strong>" +
        money((c * n) / 100) +
        "</strong>";
      return [formatName(p[1]), n, money(c / 100), money((c * n) / 100), c * n];
    });
    const off = +$("#off").value,
      sub = list.reduce((v, r) => v + r[4], 0),
      ded = Math.round((sub * off) / 100);
    const sums = [
      ["Subtotal", money(sub / 100)],
      [discount + " (" + off + "%)", "−" + money(ded / 100)],
      [total, money((sub - ded) / 100)],
    ];
    const invalid = $("#tool input:invalid") || !sub;
    $("#save").disabled = !!invalid;
    $("#cost").innerHTML = invalid
      ? t(
          "Use whole units (0–999), at least one product and a whole discount of 0–100%.",
          "Indica unidades enteras (0–999), al menos un producto y descuento entero de 0 a 100 %.",
        )
      : join(sums.map(([a, b]) => `<p>${a}<b>${b}</b></p>`));
    if (!invalid)
      sync(
        Object.fromEntries(
          [...document.querySelectorAll("#tool input,#tool select")].map(
            (e) => [e.id, e.value],
          ),
        ),
      );
    return [list.filter((x) => x[1]), sums];
  }
  $("#tool").oninput = recalc;
  recalc();
  $("#save").onclick = async () => {
    if (!(await ready)) {
      $("#cost").textContent = t(
        "Reload to enable PDF export.",
        "Recarga para habilitar la descarga de PDF.",
      );
      return;
    }
    const [list, sums] = recalc();
    const pdf = new window.jspdf.jsPDF();
    pdf
      .setFillColor("#123d41")
      .rect(0, 0, 210, 50, "F")
      .setTextColor("#ffffff")
      .setFontSize(26)
      .text(t("Pro forma quote", "Proforma"), 18, 26)
      .setFontSize(11)
      .text(independent, 18, 38);
    pdf
      .setTextColor("#123d41")
      .setFontSize(12)
      .text("Javier Chacha  /  USD", 18, 67);
    [[product, qty, price, total], ...list].forEach((row, i) => {
      const y = 88 + i * 16;
      pdf.setFont("helvetica", i ? "normal" : "bold");
      row
        .slice(0, 4)
        .forEach((x, j) =>
          pdf.text(String(x), [18, 112, 152, 192][j], y, {
            align: j ? "right" : "left",
          }),
        );
      pdf.setDrawColor(190, 211, 211).line(18, y + 5, 192, y + 5);
    });
    sums.forEach(([a, b], i) => {
      pdf
        .setFontSize(i === 2 ? 16 : 12)
        .text(a, 105, 171 + i * 15)
        .text(b.replace("−", "-"), 192, 171 + i * 15, { align: "right" });
    });
    pdf
      .setFontSize(10)
      .text(
        t(
          "Sample only. No commercial validity.",
          "Solo demostración. Sin validez comercial.",
        ),
        18,
        268,
      );
    pdf.save("Proforma.pdf");
  };
}
async function init() {
  if (!demo) return landing();
  document.body.className = demo;
  $("meta[name=theme-color]").content = {
    a: "#f1f5fa",
    b: "#101725",
    c: "#faf4e5",
    d: "#edf5f3",
  }[demo];
  const desc = [
    t(
      "Compare the Spanish PDF with the English workbook. Select the page image to enlarge it.",
      "Compara el PDF en español con el Excel en inglés. Pulsa la imagen para ampliar la página.",
    ),
    summaries[1],
    t(
      "Inspect field changes in a 1,240-row source. Dots mark spaces. Source values stay in English.",
      "Revisa los campos de 1.240 filas. Los puntos indican espacios. Los valores se conservan en inglés.",
    ),
    summaries[3],
  ];
  main.innerHTML = `<div class="wrap studio"><a class="back" href="${home}#work">‹ ${sections.work}</a><small>${independent}</small><h1>${names[demo]}</h1><p>${desc["abcd".indexOf(demo)]}</p><section id="tool">${t("Loading…", "Cargando…")}</section><nav class="switch">${join(
    Object.keys(names)
      .filter((id) => id !== demo)
      .map((id) => `<a href="${link(id)}">${names[id]} ${arrow}</a>`),
  )}</nav></div>`;
  await { a: conversion, b: dashboard, c: cleaning, d: quote }[demo]();
}
init().catch((err) => {
  console.error(err);
  $("#tool").textContent = t(
    "Open the local launcher and refresh this page.",
    "Inicia el lanzador local y actualiza esta página.",
  );
});

