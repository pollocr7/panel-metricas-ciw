$(document).ready(function () {
  // Conjunto de datos simulados para las tres métricas empresariales
  const dashboardData = {
    ventas: {
      title: "Monitor de Ventas",
      subtitle: "Ingresos mensuales, conversión y desempeño por categoría.",
      kpis: [
        { label: "Ventas del Mes", value: "$184,500", delta: "+14.2% vs mes anterior", detail: "Meta mensual alcanzada al 108% en canales digitales y mostrador." },
        { label: "Ticket Promedio", value: "$1,420", delta: "+5.8% conversión", detail: "Incremento impulsado por paquetes combinados y envíos sin costo." },
        { label: "Órdenes Completadas", value: "1,299", delta: "98.4% entrega a tiempo", detail: "Solo 21 pedidos en proceso de validación de pago." }
      ],
      chart: [
        { label: "Ene", value: 120, display: "$120k", info: "Inicio de año con campañas de retención." },
        { label: "Feb", value: 138, display: "$138k", info: "Crecimiento en línea blanca y accesorios." },
        { label: "Mar", value: 152, display: "$152k", info: "Promociones de temporada incrementaron el ticket." },
        { label: "Abr", value: 165, display: "$165k", info: "Mayor tráfico móvil desde campañas sociales." },
        { label: "May", value: 184, display: "$184k", info: "Máximo histórico del trimestre." }
      ],
      columns: ["Folio / Categoría", "Canal", "Monto", "Estado"],
      rows: [
        { col1: "VTA-104 | Laptops y Cómputo", col2: "Tienda Web", col3: "$48,900", status: "Óptimo", badgeClass: "status-ok", notes: "18 unidades vendidas; margen bruto del 24%." },
        { col1: "VTA-105 | Accesorios de Red", col2: "Ventas B2B", col3: "$32,400", status: "Óptimo", badgeClass: "status-ok", notes: "Pedido corporativo facturado y despachado." },
        { col1: "VTA-106 | Periféricos y Audio", col2: "Marketplace", col3: "$19,750", status: "Revisión", badgeClass: "status-warn", notes: "2 devoluciones por incompatibilidad reportadas." },
        { col1: "VTA-107 | Licencias y Software", col2: "Tienda Web", col3: "$27,600", status: "Óptimo", badgeClass: "status-ok", notes: "Renovaciones automáticas activas." }
      ]
    },
    inventario: {
      title: "Control de Inventario",
      subtitle: "Existencias en almacén, puntos de reorden y rotación de SKU.",
      kpis: [
        { label: "SKUs Activos", value: "412", delta: "96.1% disponibilidad", detail: "Catálogo sincronizado entre almacén central y tienda." },
        { label: "Stock Crítico", value: "9 artículos", delta: "Requieren reposición", detail: "Por debajo del punto mínimo de seguridad de 15 unidades." },
        { label: "Valor de Inventario", value: "$642,000", delta: "Rotación de 18 días", detail: "Sin obsolescencia acumulada mayor a 60 días." }
      ],
      chart: [
        { label: "Almacén A", value: 175, display: "175 u.", info: "Alta rotación en electrónica y cables." },
        { label: "Almacén B", value: 140, display: "140 u.", info: "Resguardo de equipos de oficina." },
        { label: "Stock Mín.", value: 65, display: "65 u.", info: "Umbral de alerta preventiva." },
        { label: "En Tránsito", value: 110, display: "110 u.", info: "Proveedor logístico programado para mañana." }
      ],
      columns: ["SKU / Producto", "Ubicación", "Existencia", "Estado"],
      rows: [
        { col1: "SKU-881 | Switch Gigabit 24P", col2: "Almacén A", col3: "6 unidades", status: "Bajo", badgeClass: "status-low", notes: "Orden de compra #OC-55 enviada a proveedor." },
        { col1: "SKU-412 | Cable UTP Cat6 (305m)", col2: "Almacén A", col3: "48 bobinas", status: "Óptimo", badgeClass: "status-ok", notes: "Cobertura estimada para 35 días." },
        { col1: "SKU-209 | SSD NVMe 1TB", col2: "Almacén B", col3: "12 unidades", status: "Revisión", badgeClass: "status-warn", notes: "Aumentó la demanda semanal un 30%." },
        { col1: "SKU-905 | No-Break 1200VA", col2: "Almacén B", col3: "29 unidades", status: "Óptimo", badgeClass: "status-ok", notes: "Auditoría de existencias verificada." }
      ]
    },
    empleados: {
      title: "Rendimiento de Empleados",
      subtitle: "Productividad, cumplimiento de metas y tiempos de respuesta.",
      kpis: [
        { label: "Cumplimiento de Metas", value: "92.5%", delta: "+4.1% vs mes anterior", detail: "Evaluación trimestral de ventas, soporte y logística." },
        { label: "Tiempo Prom. Atención", value: "6.4 min", delta: "-1.8 min más rápido", detail: "Mejora en resolución de tickets y atención a clientes." },
        { label: "Asistencia y Puntualidad", value: "97.8%", delta: "Excelente continuidad", detail: "Cobertura completa en turnos matutino y vespertino." }
      ],
      chart: [
        { label: "Ventas", value: 168, display: "94%", info: "Equipo comercial supera cuota mensual." },
        { label: "Soporte", value: 155, display: "89%", info: "Alta satisfacción (CSAT 4.8/5)." },
        { label: "Logística", value: 178, display: "97%", info: "Preparación de pedidos sin retrasos." },
        { label: "TI / Ops", value: 162, display: "91%", info: "Disponibilidad de sistemas al 99.9%." }
      ],
      columns: ["Colaborador / Área", "Rol", "Desempeño", "Estado"],
      rows: [
        { col1: "Valeria Mendoza | Ventas", col2: "Ejecutiva Comercial", col3: "96% meta", status: "Óptimo", badgeClass: "status-ok", notes: "Lidera cierre de cuentas empresariales." },
        { col1: "Carlos Herrera | Logística", col2: "Coordinador Almacén", col3: "94% meta", status: "Óptimo", badgeClass: "status-ok", notes: "Cero errores de surtido en la última semana." },
        { col1: "Andrea Ruiz | Soporte", col2: "Especialista Atención", col3: "84% meta", status: "Revisión", badgeClass: "status-warn", notes: "Capacitación programada en nueva herramienta CRM." },
        { col1: "Luis Navarro | TI", col2: "Analista de Sistemas", col3: "95% meta", status: "Óptimo", badgeClass: "status-ok", notes: "Automatizó reportes diarios de inventario." }
      ]
    }
  };

  let currentView = "ventas";

  // Renderiza KPIs, gráfico y tabla con efectos jQuery
  function renderView(viewKey) {
    currentView = viewKey;
    const data = dashboardData[viewKey];

    $("#viewTitle").text(data.title);
    $("#viewSubtitle").text(data.subtitle);
    $("#searchInput").val("");
    $("#keyStatus").text("Filtro limpio");
    $("#inspectorCard").slideUp(200);

    // 1. KPIs
    const $kpiGrid = $("#kpiGrid").hide();
    $kpiGrid.empty();
    data.kpis.forEach((kpi) => {
      const $card = $(`
        <div class="kpi-card">
          <div class="kpi-label">${kpi.label}</div>
          <div class="kpi-value">${kpi.value}</div>
          <div class="kpi-delta">${kpi.delta}</div>
        </div>
      `);
      // Evento hover en KPI
      $card.hover(
        function () {
          $(this).addClass("hovered");
          $("#hoverPreview").text(`Indicador: ${kpi.label} (${kpi.value})`);
        },
        function () {
          $(this).removeClass("hovered");
          $("#hoverPreview").text("Pasa el cursor sobre una barra");
        }
      );
      // Evento click en KPI
      $card.on("click", function () {
        openInspector(kpi.label, `Valor actual: ${kpi.value} | ${kpi.delta}`, kpi.detail, "KPI");
      });
      $kpiGrid.append($card);
    });
    $kpiGrid.fadeIn(350);

    // 2. Gráfico de barras interactivo
    const $chart = $("#barChart").hide();
    $chart.empty();
    const maxVal = Math.max(...data.chart.map((item) => item.value));

    data.chart.forEach((item) => {
      const heightPct = Math.max(18, Math.round((item.value / maxVal) * 100));
      const $bar = $(`
        <div class="bar-group" title="${item.label}: ${item.display}">
          <span class="bar-value">${item.display}</span>
          <div class="bar-fill" style="height: ${heightPct}%;"></div>
          <span class="bar-label">${item.label}</span>
        </div>
      `);

      // Evento hover en barra del gráfico
      $bar.hover(
        function () {
          $(this).addClass("hovered");
          $("#hoverPreview").text(`${item.label}: ${item.display} — ${item.info}`);
        },
        function () {
          $(this).removeClass("hovered");
          $("#hoverPreview").text("Pasa el cursor sobre una barra");
        }
      );

      // Evento click en barra del gráfico
      $bar.on("click", function () {
        $(".bar-group").removeClass("selected");
        $(this).addClass("selected");
        openInspector(
          `${item.label} (${item.display})`,
          "Detalle del punto seleccionado en el gráfico",
          item.info,
          "GRÁFICO"
        );
      });

      $chart.append($bar);
    });
    $chart.fadeIn(400);

    // 3. Tabla de registros
    const $thead = $("#tableHead").empty();
    $thead.append(`
      <tr>
        <th>${data.columns[0]}</th>
        <th>${data.columns[1]}</th>
        <th>${data.columns[2]}</th>
        <th>${data.columns[3]}</th>
      </tr>
    `);

    renderTableRows(data.rows);
  }

  function renderTableRows(rows) {
    const $tbody = $("#tableBody").hide();
    $tbody.empty();

    rows.forEach((r) => {
      const $tr = $(`
        <tr>
          <td><strong>${r.col1}</strong></td>
          <td>${r.col2}</td>
          <td>${r.col3}</td>
          <td><span class="status-pill ${r.badgeClass}">${r.status}</span></td>
        </tr>
      `);

      // Evento hover en fila de tabla
      $tr.hover(
        function () {
          $(this).addClass("hovered");
        },
        function () {
          $(this).removeClass("hovered");
        }
      );

      // Evento click en fila de tabla
      $tr.on("click", function () {
        openInspector(
          r.col1,
          `${r.col2} • ${r.col3} • Estado: ${r.status}`,
          r.notes,
          "REGISTRO"
        );
      });

      $tbody.append($tr);
    });

    $("#recordCount").text(`${rows.length} registro${rows.length === 1 ? "" : "s"}`);
    $tbody.fadeIn(250);
  }

  function openInspector(title, meta, description, tag) {
    $("#inspectorTag").text(tag);
    $("#inspectorTitle").text(title);
    $("#inspectorMeta").text(meta);
    $("#inspectorDescription").text(description);
    $("#inspectorCard").stop(true, true).fadeIn(250);
  }

  // Eventos de mouse en navegación
  $(".nav-btn").on("click", function () {
    const targetView = $(this).data("view");
    $(".nav-btn").removeClass("active");
    $(this).addClass("active");
    renderView(targetView);

    // Cerrar menú en pantallas móviles al seleccionar vista
    if (window.innerWidth <= 768) {
      $("#sidebar").removeClass("open");
    }
  });

  $(".nav-btn").hover(
    function () {
      $(this).addClass("hovered");
    },
    function () {
      $(this).removeClass("hovered");
    }
  );

  // Botón menú móvil y botón cerrar inspector
  $("#btnToggleMenu").on("click", function () {
    $("#sidebar").toggleClass("open");
  });

  $("#btnCloseInspector").on("click", function () {
    $("#inspectorCard").slideUp(200);
  });

  // Efecto slideToggle para nota ejecutiva
  $("#btnToggleNotes").on("click", function () {
    $("#executiveNote").slideToggle(250);
  });

  // Eventos de teclado: keydown y keyup
  $("#searchInput").on("keydown", function (e) {
    $("#keyStatus").text(`Tecla: ${e.key}`);
    if (e.key === "Escape") {
      $(this).val("");
      renderTableRows(dashboardData[currentView].rows);
      $("#keyStatus").text("Búsqueda limpiada");
    }
  });

  $("#searchInput").on("keyup", function () {
    const query = $(this).val().toLowerCase().trim();
    const filtered = dashboardData[currentView].rows.filter(
      (r) =>
        r.col1.toLowerCase().includes(query) ||
        r.col2.toLowerCase().includes(query) ||
        r.status.toLowerCase().includes(query)
    );
    renderTableRows(filtered);
    $("#keyStatus").text(query ? `Filtrando: "${query}"` : "Mostrando todo");
  });

  // Atajos globales con keydown
  $(document).on("keydown", function (e) {
    const isTyping = $(document.activeElement).is("input, textarea");

    if (!isTyping && e.key === "/") {
      e.preventDefault();
      $("#searchInput").focus();
      $("#keyStatus").text("Buscador activo");
    } else if (!isTyping && e.key === "1") {
      $('.nav-btn[data-view="ventas"]').trigger("click");
    } else if (!isTyping && e.key === "2") {
      $('.nav-btn[data-view="inventario"]').trigger("click");
    } else if (!isTyping && e.key === "3") {
      $('.nav-btn[data-view="empleados"]').trigger("click");
    }
  });

  // Carga inicial
  renderView("ventas");
});