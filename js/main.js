/* Portafolio · funciones de la página: menú, tema, foto, proyectos y ficha */
(function () {
  "use strict";

  var proyectos = window.PROYECTOS || [];
  var CATEGORIAS = {
    movilidad: "Movilidad y transporte",
    territorio: "Territorio y comunidad",
    datos: "Herramientas de datos",
    educacion: "Educación"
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
  btnMenu.addEventListener("click", function () {
    var abierto = menu.classList.toggle("abierto");
    btnMenu.setAttribute("aria-expanded", abierto ? "true" : "false");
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

  function botonEnlace(url, texto, primario) {
    var a = el("a", {
      href: url, target: "_blank", rel: "noopener",
      clase: "btn " + (primario ? "btn--primario" : "btn--secundario"), texto: texto
    });
    a.addEventListener("click", function (e) { e.stopPropagation(); });
    return a;
  }

  function tarjeta(p) {
    var img = el("img", { src: p.imagenes[0], alt: "Captura de " + p.titulo, loading: "lazy", width: "1200", height: "750" });
    var barra = el("div", { clase: "navegador__barra" }, [
      el("i"), el("i"), el("i"), el("span", { clase: "navegador__url", texto: dominio(p.enlace) })
    ]);
    var etiquetas = el("div", { clase: "etiquetas" }, p.etiquetas.slice(0, 3).map(function (t) {
      return el("span", { texto: t });
    }));
    var acciones = el("div", { clase: "proyecto__acciones" }, [
      botonEnlace(p.enlace, "Abrir proyecto ↗", true),
      p.codigo ? botonEnlace(p.codigo, "Código", false) : null
    ]);
    var art = el("article", { clase: "proyecto", tabindex: "0", role: "button", "aria-label": "Ver detalle de " + p.titulo, "data-id": p.id }, [
      p.destacado ? el("span", { clase: "destacado", texto: "Destacado" }) : null,
      el("div", { clase: "navegador" }, [barra, el("div", { clase: "proyecto__img" }, [img])]),
      el("div", { clase: "proyecto__cuerpo" }, [
        etiquetas,
        el("h3", { texto: p.titulo }),
        el("p", { texto: p.resumen }),
        acciones
      ])
    ]);
    art.addEventListener("click", function () { abrirFicha(p.id); });
    art.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); abrirFicha(p.id); }
    });
    return art;
  }

  function pintar(filtro) {
    grilla.textContent = "";
    proyectos
      .filter(function (p) { return filtro === "todos" || p.categorias.indexOf(filtro) !== -1; })
      .forEach(function (p) { grilla.appendChild(tarjeta(p)); });
  }

  var botonesFiltro = document.querySelectorAll(".filtro");
  botonesFiltro.forEach(function (b) {
    b.addEventListener("click", function () {
      botonesFiltro.forEach(function (x) {
        x.classList.toggle("activo", x === b);
        x.setAttribute("aria-pressed", x === b ? "true" : "false");
      });
      pintar(b.getAttribute("data-filtro"));
    });
  });
  pintar("todos");

  // ---------- Ficha ampliada (modal) ----------
  var modal = document.getElementById("modal");
  var mImg = document.getElementById("modal-img");
  var mMini = document.getElementById("modal-miniaturas");

  function mostrarImagen(p, i) {
    mImg.src = p.imagenes[i];
    mImg.alt = "Captura " + (i + 1) + " de " + p.titulo;
    Array.prototype.forEach.call(mMini.children, function (b, j) { b.classList.toggle("activo", i === j); });
  }

  function abrirFicha(id) {
    var p = proyectos.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    document.getElementById("modal-titulo").textContent = p.titulo;
    document.getElementById("modal-descripcion").textContent = p.descripcion;
    document.getElementById("modal-datos").textContent = p.datos;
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
        var b = el("button", { type: "button", "aria-label": "Ver captura " + (i + 1) }, [el("img", { src: src, alt: "" })]);
        b.addEventListener("click", function () { mostrarImagen(p, i); });
        mMini.appendChild(b);
      });
    }
    mostrarImagen(p, 0);

    var botones = document.getElementById("modal-botones");
    botones.textContent = "";
    botones.appendChild(botonEnlace(p.enlace, "Abrir proyecto ↗", true));
    if (p.codigo) botones.appendChild(botonEnlace(p.codigo, "Ver código", false));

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
