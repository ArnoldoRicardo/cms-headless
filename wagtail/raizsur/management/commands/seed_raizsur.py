import os

from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from wagtail.models import Page, Site

from raizsur.models import (
    Nodo,
    Proyecto,
    Convocatoria,
    SiteConfig,
    RaizSurPage,
)

User = get_user_model()


class Command(BaseCommand):
    help = "Seed de datos iniciales para Raíz Sur"

    def handle(self, *args, **options):
        if Nodo.objects.exists():
            self.stdout.write("Ya existen datos, saltando seed.")
            return

        # --- Superadmin ---
        email = os.environ.get("ADMIN_EMAIL", "admin@raizsur.org")
        password = os.environ.get("ADMIN_PASSWORD", "admin123")
        if not User.objects.filter(username="admin").exists():
            User.objects.create_superuser(
                username="admin",
                email=email,
                password=password,
                first_name="Admin",
                last_name="Raíz Sur",
            )
            self.stdout.write(f"Superadmin creado: {email}")

        # --- Editor user ---
        editor_email = os.environ.get("EDITOR_EMAIL", "solmarena@raizsur.org")
        editor_password = os.environ.get("EDITOR_PASSWORD", "solmarena123")
        if not User.objects.filter(username="solmarena").exists():
            User.objects.create_user(
                username="solmarena",
                email=editor_email,
                password=editor_password,
                first_name="Solmarena",
                last_name="Torres Aguilar",
                is_staff=True,
            )
            self.stdout.write(f"Editor creado: {editor_email}")

        # --- Site Config ---
        SiteConfig.objects.create(
            site_name="Raíz Sur",
            tagline="Cultura, territorio y tecnología para construir futuros más justos.",
            primary_color="#C45A3C",
            secondary_color="#2A5C5A",
            footer_text="© 2026 Raíz Sur. Todos los derechos reservados.",
        )
        self.stdout.write("SiteConfig creada")

        # --- Nodos ---
        nodos_data = [
            ("Vida comunitaria y cuidados", "vida-comunitaria", "Acompañamos comunidades, barrios y personas en movilidad a través de procesos de memoria, escucha, mediación y cuidado mutuo.", 1),
            ("Alimentación, territorio y soberanía alimentaria", "alimentacion-soberania", "Entendemos la alimentación como un acto cultural, político y territorial.", 2),
            ("Justicia climática y ecologías culturales", "justicia-climatica", "Asumimos la crisis climática como un desafío también cultural.", 3),
            ("Innovación tecnológica y cultura digital", "innovacion-tech", "La tecnología es una herramienta de inclusión, documentación, creación y articulación.", 4),
            ("Prácticas creativas y artísticas", "practicas-creativas", "El arte atraviesa todo lo que hacemos.", 5),
            ("Políticas culturales y derechos culturales", "politicas-culturales", "La cultura también se defiende en el espacio público.", 6),
        ]
        nodos = {}
        for name, slug, desc, order in nodos_data:
            nodo = Nodo.objects.create(name=name, slug=slug, description=desc, order=order)
            nodos[slug] = nodo
            self.stdout.write(f"Nodo: {name}")

        # --- Proyectos ---
        proyectos_data = [
            {
                "title": "Grabado Vivo",
                "slug": "grabado-vivo",
                "description": "Proceso de creación gráfica y acompañamiento comunitario que activa memoria, expresión y cuidado a través de prácticas artísticas colectivas.",
                "location": "Tuxtla Gutiérrez, Chiapas",
                "year": "2025",
                "project_status": "activo",
                "nodos": ["practicas-creativas", "vida-comunitaria", "politicas-culturales"],
            },
            {
                "title": "Laboratorios para Habitar la Cultura",
                "slug": "laboratorios-habitar-cultura",
                "description": "Espacios de formación, reflexión crítica y acción colectiva sobre gestión cultural, memoria, territorio y derechos culturales.",
                "location": "Chiapas y colaboraciones en red",
                "year": "2025–2026",
                "project_status": "activo",
                "nodos": ["politicas-culturales", "vida-comunitaria", "practicas-creativas"],
            },
            {
                "title": "Metadatos",
                "slug": "metadatos",
                "description": "Plataforma de cruce entre arte, tecnología, territorio y cultura digital desde el sur.",
                "location": "Tuxtla Gutiérrez, Chiapas",
                "year": "2016–2019 · Reactivación 2026",
                "project_status": "en-reactivacion",
                "nodos": ["innovacion-tech", "practicas-creativas"],
            },
            {
                "title": "Polinizadoras del Barrio",
                "slug": "polinizadoras-del-barrio",
                "description": "Proyecto de justicia climática desde lo cotidiano que impulsa una red viva de jardines comunitarios.",
                "location": "Tuxtla Gutiérrez, Chiapas",
                "year": "2025–2026",
                "project_status": "activo",
                "nodos": ["justicia-climatica", "vida-comunitaria", "alimentacion-soberania"],
            },
            {
                "title": "Re:",
                "slug": "re",
                "description": "Diseño y circulación de piezas impresas y colaborativas que vincula arte, producción local y apoyo a causas sociales.",
                "location": "Chiapas",
                "year": "2025–2026",
                "project_status": "fase-inicial",
                "nodos": ["practicas-creativas"],
            },
            {
                "title": "Recetas al Vuelo",
                "slug": "recetas-al-vuelo",
                "description": "Proyecto que cruza migración, memoria, cocina y narrativas comunitarias para resguardar saberes como archivo vivo.",
                "location": "Chiapas / Sur de México",
                "year": "2025–2026",
                "project_status": "en-desarrollo",
                "nodos": ["alimentacion-soberania", "vida-comunitaria"],
            },
        ]
        for pdata in proyectos_data:
            nodo_slugs = pdata.pop("nodos")
            proyecto = Proyecto.objects.create(**pdata)
            proyecto.nodos.set([nodos[s] for s in nodo_slugs])
            self.stdout.write(f"Proyecto: {proyecto.title}")

        # --- Convocatoria ---
        Convocatoria.objects.create(
            title="Polinizadoras del Barrio",
            slug="polinizadoras-del-barrio",
            description="Convocatoria abierta! Red viva de jardines y justicia climática desde lo cotidiano.",
            external_link="https://drive.google.com/file/d/17aIts8NwpTGWRFqI-U5PfsNb9fPMB54j/view?usp=sharing",
            status="abierta",
        )
        self.stdout.write("Convocatoria creada")

        # --- Pages ---
        root_page = Page.objects.first()

        home = RaizSurPage(
            title="Inicio",
            slug="inicio",
            page_type="hero",
            content=[
                ("hero", {
                    "title": "Cultura, territorio y tecnología para construir futuros más justos.",
                    "subtitle": "Raíz Sur es una plataforma situada en el sur de México que articula arte, comunidad e innovación crítica.",
                    "cta_text": "Explora nuestros proyectos",
                    "cta_link": "#proyectos",
                }),
            ],
        )
        root_page.add_child(instance=home)
        self.stdout.write("Página: Inicio")

        about = RaizSurPage(
            title="Acerca de",
            slug="acerca-de",
            page_type="about",
        )
        root_page.add_child(instance=about)
        self.stdout.write("Página: Acerca de")

        contacto = RaizSurPage(
            title="Contacto",
            slug="contacto",
            page_type="contact",
        )
        root_page.add_child(instance=contacto)
        self.stdout.write("Página: Contacto")

        recursos = RaizSurPage(
            title="Recursos",
            slug="recursos",
            page_type="resources",
        )
        root_page.add_child(instance=recursos)
        self.stdout.write("Página: Recursos")

        # Update default site to point to home page
        site = Site.objects.first()
        if site:
            site.root_page = home
            site.site_name = "Raíz Sur"
            site.save()

        self.stdout.write(self.style.SUCCESS("\n=== Seed completado ==="))
        self.stdout.write(f"Superadmin: {email} / {password}")
        self.stdout.write(f"Editor: {editor_email} / {editor_password}")
