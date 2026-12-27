/* Portafolio · funciones de la página: menú, tema, foto, proyectos y ficha */
(function () {
  "use strict";

  var proyectos = window.PROYECTOS || [];
  var TIPOS = window.TIPOS || {};
  function nombreTipo(t) { return (TIPOS[t] && TIPOS[t].nombre) || t || ""; }
  var CATEGORIAS = {
    movilidad: "Movilidad y transporte",
    territorio: "Territorio y comunidad",
    datos: "Herramientas de datos",
    educacion: "Educación",
    emprendimiento: "Emprendimiento"
  };

  // ---------- Utilidad: crear elementos sin innerHTML ----------
  function el(tag, attrs, hijos) {
    var nodo = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "texto") nodo.textContent = attrs[k];
      else if (k === "clase") nodo.className = attrs[k];
      else nodo.setAttribute(k, attrs[k]);
    });
    (hijos || []).forEach(function (h) { if (h) nodo.appendChild(h); });
    return nodo;
  }

  // Texto alternativo de una captura: su leyenda si existe
  function textoAlt(p, i) {
    return (p.leyendas && p.leyendas[i]) ? "Captura de " + p.titulo + ": " + p.leyendas[i] : "Captura " + (i + 1) + " de " + p.titulo;
  }

  function dominio(url) {
    try { var u = new URL(url); return u.host + u.pathname.replace(/\/$/, ""); }
    catch (e) { return url; }
  }

  // ---------- Año del pie ----------
  document.getElementById("anio").textContent = new Date().getFullYear();

  // ---------- Foto de perfil (usa iniciales si aún no hay foto) ----------
  var foto = document.getElementById("foto");
  var fotoImg = document.getElementById("foto-img");
  function sinFoto() { foto.classList.add("sin-foto"); }
  fotoImg.addEventListener("error", sinFoto);
  if (fotoImg.complete && fotoImg.naturalWidth === 0) sinFoto();

  // ---------- Tema claro / oscuro ----------
  var raiz = document.documentElement;
  document.getElementById("btn-tema").addEventListener("click", function () {
    var actual = raiz.getAttribute("data-tema") ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "oscuro" : "claro");
    var nuevo = actual === "oscuro" ? "claro" : "oscuro";
    raiz.setAttribute("data-tema", nuevo);
    localStorage.setItem("tema", nuevo);
  });

  // ---------- Menú en celular ----------
  var menu = document.getElementById("menu");
  var btnMenu = document.getElementById("btn-menu");
  function cerrarMenu() {
    menu.classList.remove("abierto");
    btnMenu.setAttribute("aria-expanded", "false");
  }
  btnMenu.addEventListener("click", function () {
    var abierto = menu.classList.toggle("abierto");
    btnMenu.setAttribute("aria-expanded", abierto ? "true" : "false");
    // Lleva el foco al primer enlace: el menú está antes del botón en el orden de tabulación
    if (abierto) menu.querySelector("a").focus();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu.classList.contains("abierto")) { cerrarMenu(); btnMenu.focus(); }
  });
  menu.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      menu.classList.remove("abierto");
      btnMenu.setAttribute("aria-expanded", "false");
    }
  });

  // ---------- Sombra de la barra y sección activa ----------
  var nav = document.getElementById("nav");
  window.addEventListener("scroll", function () {
    nav.classList.toggle("con-sombra", window.scrollY > 8);
  }, { passive: true });

  var enlacesMenu = Array.prototype.slice.call(menu.querySelectorAll("a"));
  if ("IntersectionObserver" in window) {
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting) {
          enlacesMenu.forEach(function (a) {
            a.classList.toggle("activo", a.getAttribute("href") === "#" + en.target.id);
          });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (s) { obs.observe(s); });
  }

  // ---------- Tarjetas de proyectos ----------
  var grilla = document.getElementById("grilla-proyectos");

  // Botón que abre un sitio externo en otra pestaña. "detalle" completa el nombre accesible.
  function botonEnlace(url, texto, primario, detalle) {
    var a = el("a", {
      href: url, target: "_blank", rel: "noopener",
      clase: "btn " + (primario ? "btn--primario" : "btn--secundario")
    }, [document.createTextNode(texto + " "), el("span", { "aria-hidden": "true", texto: "↗" })]);
    if (detalle) a.setAttribute("aria-label", texto + " " + detalle + " (se abre en otra pestaña)");
    a.addEventListener("click", function (e) { e.stopPropagation(); });
    return a;
  }

  function tarjeta(p) {
    var img = el("img", { src: p.imagenes[0], alt: textoAlt(p, 0), loading: "lazy", width: "1200", height: "750" });
    var barra = el("div", { clase: "navegador__barra" }, [
      el("i"), el("i"), el("i"), el("span", { clase: "navegador__url", texto: dominio(p.enlace) })
    ]);
    var meta = el("p", { clase: "proyecto__meta" }, [
      el("span", { clase: "tipo tipo--" + p.tipo, texto: nombreTipo(p.tipo) }),
      p.estado ? el("span", { clase: "estado", texto: p.estado }) : null
    ]);
    var etiquetas = el("p", { clase: "proyecto__tec", texto: p.etiquetas.slice(0, 4).join(" · ") });
    var datos = el("dl", { clase: "proyecto__datos" }, [
      p.rol ? el("div", {}, [el("dt", { texto: "Mi rol" }), el("dd", { texto: p.rol })]) : null,
      p.alcance ? el("div", {}, [el("dt", { texto: "Alcance" }), el("dd", { texto: p.alcance })]) : null
    ]);
    var detalle = el("button", { type: "button", clase: "btn btn--secundario", texto: "Ver detalle", "aria-label": "Ver detalle de " + p.titulo });
    detalle.addEventListener("click", function (e) { e.stopPropagation(); abrirFicha(p.id); });
    var acciones = el("div", { clase: "proyecto__acciones" }, [
      detalle,
      botonEnlace(p.enlace, "Abrir", true, p.titulo),
      p.codigo ? botonEnlace(p.codigo, "Código", false, "de " + p.titulo) : null
    ]);
    var art = el("article", { clase: "proyecto", "data-id": p.id }, [
      el("div", { clase: "navegador" }, [barra, el("div", { clase: "proyecto__img" }, [img])]),
      el("div", { clase: "proyecto__cuerpo" }, [
        meta,
        el("h3", { texto: p.titulo }),
        el("p", { texto: p.resumen }),
        datos,
        etiquetas,
        acciones
      ])
    ]);
    art.addEventListener("click", function (e) {
      if (!e.target.closest("a, button")) abrirFicha(p.id);
    });
    return art;
  }

  function pintar(filtro) {
    grilla.textContent = "";
    proyectos
      .filter(function (p) { return filtro === "todos" || p.tipo === filtro; })
      .forEach(function (p) { grilla.appendChild(tarjeta(p)); });
  }

  // Leyenda y filtros: solo con los tipos que tienen al menos un trabajo
  var tiposUsados = Object.keys(TIPOS).filter(function (t) {
    return proyectos.some(function (p) { return p.tipo === t; });
  });
  var leyenda = document.getElementById("tipos");
  tiposUsados.forEach(function (t) {
    leyenda.appendChild(el("div", {}, [
      el("dt", {}, [el("span", { clase: "tipo tipo--" + t, texto: TIPOS[t].nombre })]),
      el("dd", { texto: TIPOS[t].descripcion })
    ]));
  });
  var cajaFiltros = document.getElementById("filtros");
  [["todos", "Todos"]].concat(tiposUsados.map(function (t) { return [t, TIPOS[t].plural]; }))
    .forEach(function (f, i) {
      var n = f[0] === "todos" ? proyectos.length : proyectos.filter(function (p) { return p.tipo === f[0]; }).length;
      var b = el("button", { type: "button", clase: "filtro" + (i === 0 ? " activo" : ""), "aria-pressed": i === 0 ? "true" : "false", "data-filtro": f[0] }, [
        document.createTextNode(f[1] + " "), el("span", { clase: "filtro__n", texto: "(" + n + ")" })
      ]);
      b.addEventListener("click", function () {
        Array.prototype.forEach.call(cajaFiltros.children, function (x) {
          x.classList.toggle("activo", x === b);
          x.setAttribute("aria-pressed", x === b ? "true" : "false");
        });
        pintar(f[0]);
      });
      cajaFiltros.appendChild(b);
    });
  pintar("todos");

  // ---------- Ficha ampliada (modal) ----------
  var modal = document.getElementById("modal");
  var mImg = document.getElementById("modal-img");
  var mMini = document.getElementById("modal-miniaturas");

  var mLeyenda = el("p", { clase: "galeria__leyenda" });
  mImg.insertAdjacentElement("afterend", mLeyenda);

  function mostrarImagen(p, i) {
    mImg.src = p.imagenes[i];
    mImg.alt = textoAlt(p, i);
    mLeyenda.textContent = (p.leyendas && p.leyendas[i]) || "";
    Array.prototype.forEach.call(mMini.children, function (b, j) { b.classList.toggle("activo", i === j); });
  }

  function abrirFicha(id) {
    var p = proyectos.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    document.getElementById("modal-titulo").textContent = p.titulo;
    document.getElementById("modal-descripcion").textContent = p.descripcion;
    document.getElementById("modal-datos").textContent = p.datos;
    document.getElementById("modal-estado").textContent = nombreTipo(p.tipo) + (p.estado ? " · " + p.estado : "");
    document.getElementById("modal-problema").textContent = p.problema || "";
    document.getElementById("modal-aporte").textContent = p.aportacion || "";
    document.getElementById("modal-aporte-bloque").hidden = !p.aportacion;
    var lim = document.getElementById("modal-limites");
    lim.textContent = "";
    (p.limites || []).forEach(function (l) { lim.appendChild(el("li", { texto: l })); });
    document.getElementById("modal-aviso").hidden = !p.streamlit;

    var etq = document.getElementById("modal-etiquetas");
    etq.textContent = "";
    p.categorias.forEach(function (c) { etq.appendChild(el("span", { texto: CATEGORIAS[c] || c })); });

    var lista = document.getElementById("modal-funciones");
    lista.textContent = "";
    p.funciones.forEach(function (f) { lista.appendChild(el("li", { texto: f })); });

    mMini.textContent = "";
    if (p.imagenes.length > 1) {
      p.imagenes.forEach(function (src, i) {
        var b = el("button", { type: "button", "aria-label": "Ver captura " + (i + 1) + ((p.leyendas && p.leyendas[i]) ? ": " + p.leyendas[i] : "") }, [el("img", { src: src, alt: "" })]);
        b.addEventListener("click", function () { mostrarImagen(p, i); });
        mMini.appendChild(b);
      });
    }
    mostrarImagen(p, 0);

    var botones = document.getElementById("modal-botones");
    botones.textContent = "";
    botones.appendChild(botonEnlace(p.enlace, "Abrir", true, p.titulo));
    if (p.codigo) botones.appendChild(botonEnlace(p.codigo, "Ver código", false, "de " + p.titulo));

    if (typeof modal.showModal === "function") modal.showModal();
    else modal.setAttribute("open", "");
  }

  document.getElementById("modal-cerrar").addEventListener("click", function () { modal.close(); });
  modal.addEventListener("click", function (e) { if (e.target === modal) modal.close(); });

  // Enlaces de Servicios que abren la ficha de un proyecto
  document.querySelectorAll("[data-abrir]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      abrirFicha(a.getAttribute("data-abrir"));
    });
  });
})();
