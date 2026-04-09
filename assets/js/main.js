class FeatureCatalog {
  constructor(targetId, items) {
    this.target = document.getElementById(targetId);
    this.items = items;
  }

  render() {
    if (!this.target) return;
    this.target.innerHTML = this.items.map((item) => `
      <article class="col-md-6 col-lg-4">
        <div class="card h-100 shadow-sm border-0">
          <div class="card-body">
            <h3 class="h5">${item.title}</h3>
            <p class="text-secondary mb-0">${item.description}</p>
          </div>
        </div>
      </article>
    `).join("");
  }
}

class CounterAnimation {
  constructor(selector) {
    this.nodes = document.querySelectorAll(selector);
  }

  run() {
    this.nodes.forEach((node) => {
      const target = Number(node.dataset.target || 0);
      let current = 0;
      const step = Math.max(1, Math.round(target / 30));
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        const suffix = target >= 99 ? "%" : "%";
        node.textContent = `${current}${suffix}`;
      }, 25);
    });
  }
}

class ContactFormValidator {
  constructor(formId, alertId) {
    this.form = document.getElementById(formId);
    this.alert = document.getElementById(alertId);
  }

  bind() {
    if (!this.form) return;
    this.form.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();
      const isValid = this.form.checkValidity();
      this.form.classList.add("was-validated");
      if (!isValid) return;
      if (this.alert) this.alert.classList.remove("d-none");
      this.form.reset();
      this.form.classList.remove("was-validated");
    });
  }
}

const features = [
  {
    title: "Despliegue en minutos",
    description: "Publica agentes con pipelines listos, sin configurar infraestructura manual."
  },
  {
    title: "Escalado automático",
    description: "Ajusta cómputo según demanda para mantener latencia estable y costos eficientes."
  },
  {
    title: "Seguridad integral",
    description: "Control de acceso por roles, cifrado en tránsito y en reposo, y logs auditables."
  },
  {
    title: "Métricas de negocio",
    description: "Visualiza costo por conversación, satisfacción y rendimiento por cada agente."
  },
  {
    title: "Integración sencilla",
    description: "Conecta CRM, ERP y canales de chat mediante API REST y webhooks."
  },
  {
    title: "Alta disponibilidad",
    description: "Arquitectura distribuida para mantener continuidad operativa de tus asistentes IA."
  }
];

new FeatureCatalog("featuresGrid", features).render();
new CounterAnimation(".counter").run();
new ContactFormValidator("contactForm", "formAlert").bind();
