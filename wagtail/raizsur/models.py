from django.db import models

from wagtail.models import Page
from wagtail.fields import RichTextField, StreamField
from wagtail.admin.panels import FieldPanel, MultiFieldPanel
from wagtail.blocks import (
    CharBlock,
    RichTextBlock,
    StructBlock,
    ListBlock,
    URLBlock,
    ChoiceBlock,
    TextBlock,
)
from wagtail.images.blocks import ImageChooserBlock
from wagtail.snippets.models import register_snippet


# --- Snippets (equivalente a collections sin páginas) ---

@register_snippet
class Nodo(models.Model):
    name = models.CharField("Nombre", max_length=255)
    slug = models.SlugField(unique=True)
    description = models.TextField("Descripción", blank=True)
    order = models.IntegerField("Orden", default=0)

    panels = [
        FieldPanel("name"),
        FieldPanel("slug"),
        FieldPanel("description"),
        FieldPanel("order"),
    ]

    class Meta:
        verbose_name = "Nodo"
        verbose_name_plural = "Nodos"
        ordering = ["order"]

    def __str__(self):
        return self.name


@register_snippet
class Proyecto(models.Model):
    STATUS_CHOICES = [
        ("activo", "Activo"),
        ("en-desarrollo", "En desarrollo"),
        ("en-reactivacion", "En reactivación"),
        ("fase-inicial", "Fase inicial"),
        ("finalizado", "Finalizado"),
    ]

    title = models.CharField("Título", max_length=255)
    slug = models.SlugField(unique=True)
    description = models.TextField("Descripción")
    long_description = models.TextField("Descripción larga", blank=True)
    location = models.CharField("Ubicación", max_length=255, blank=True)
    year = models.CharField("Año", max_length=50, blank=True)
    project_status = models.CharField(
        "Estado", max_length=20, choices=STATUS_CHOICES, default="activo"
    )
    texto_narrativo = RichTextField("Texto narrativo", blank=True)
    aliadas = models.TextField("Aliadas", blank=True)
    llamado_final = models.TextField("Llamado final", blank=True)
    nodos = models.ManyToManyField(Nodo, blank=True, verbose_name="Nodos")
    image = models.ForeignKey(
        "wagtailimages.Image",
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="+",
        verbose_name="Imagen",
    )

    panels = [
        FieldPanel("title"),
        FieldPanel("slug"),
        FieldPanel("description"),
        FieldPanel("long_description"),
        FieldPanel("image"),
        MultiFieldPanel(
            [
                FieldPanel("location"),
                FieldPanel("year"),
                FieldPanel("project_status"),
            ],
            heading="Detalles",
        ),
        FieldPanel("texto_narrativo"),
        FieldPanel("nodos"),
        FieldPanel("aliadas"),
        FieldPanel("llamado_final"),
    ]

    class Meta:
        verbose_name = "Proyecto"
        verbose_name_plural = "Proyectos"

    def __str__(self):
        return self.title


@register_snippet
class Convocatoria(models.Model):
    STATUS_CHOICES = [
        ("abierta", "Abierta"),
        ("cerrada", "Cerrada"),
        ("proxima", "Próxima"),
    ]

    title = models.CharField("Título", max_length=255)
    slug = models.SlugField(unique=True)
    description = models.TextField("Descripción")
    external_link = models.URLField("Enlace externo", blank=True)
    status = models.CharField(
        "Estado", max_length=20, choices=STATUS_CHOICES, default="abierta"
    )
    image = models.ForeignKey(
        "wagtailimages.Image",
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="+",
        verbose_name="Imagen",
    )

    panels = [
        FieldPanel("title"),
        FieldPanel("slug"),
        FieldPanel("description"),
        FieldPanel("image"),
        FieldPanel("external_link"),
        FieldPanel("status"),
    ]

    class Meta:
        verbose_name = "Convocatoria"
        verbose_name_plural = "Convocatorias"

    def __str__(self):
        return self.title


@register_snippet
class SiteConfig(models.Model):
    site_name = models.CharField("Nombre del sitio", max_length=255)
    tagline = models.CharField("Tagline", max_length=500, blank=True)
    primary_color = models.CharField("Color primario", max_length=7, default="#C45A3C")
    secondary_color = models.CharField("Color secundario", max_length=7, default="#2A5C5A")
    footer_text = models.TextField("Texto del footer", blank=True)

    panels = [
        FieldPanel("site_name"),
        FieldPanel("tagline"),
        FieldPanel("primary_color"),
        FieldPanel("secondary_color"),
        FieldPanel("footer_text"),
    ]

    class Meta:
        verbose_name = "Configuración del sitio"
        verbose_name_plural = "Configuración del sitio"

    def __str__(self):
        return self.site_name


# --- Pages (con StreamField para bloques flexibles) ---

class SocialLinkBlock(StructBlock):
    platform = ChoiceBlock(choices=[
        ("instagram", "Instagram"),
        ("facebook", "Facebook"),
        ("twitter", "Twitter/X"),
        ("youtube", "YouTube"),
        ("tiktok", "TikTok"),
    ])
    url = URLBlock()

    class Meta:
        icon = "link"
        label = "Red social"


class HeroBlock(StructBlock):
    title = CharBlock(label="Título")
    subtitle = TextBlock(label="Subtítulo")
    cta_text = CharBlock(label="Texto del botón", required=False)
    cta_link = CharBlock(label="Enlace del botón", required=False)
    image = ImageChooserBlock(label="Imagen", required=False)

    class Meta:
        icon = "home"
        label = "Hero"


class AboutBlock(StructBlock):
    heading = CharBlock(label="Título")
    body = RichTextBlock(label="Contenido")
    quote = CharBlock(label="Cita", required=False)
    person_name = CharBlock(label="Nombre", required=False)
    person_role = CharBlock(label="Rol", required=False)
    person_bio = TextBlock(label="Bio", required=False)
    redes_alianzas = TextBlock(label="Redes y alianzas", required=False)

    class Meta:
        icon = "user"
        label = "Acerca de"


class ContactBlock(StructBlock):
    heading = CharBlock(label="Título")
    body = TextBlock(label="Contenido")
    whatsapp_number = CharBlock(label="WhatsApp", required=False)
    location = CharBlock(label="Ubicación", required=False)
    social_links = ListBlock(SocialLinkBlock(), label="Redes sociales")

    class Meta:
        icon = "mail"
        label = "Contacto"


class ResourcesBlock(StructBlock):
    heading = CharBlock(label="Título")
    description = TextBlock(label="Descripción")

    class Meta:
        icon = "doc-full"
        label = "Recursos"


class RaizSurPage(Page):
    PAGE_TYPE_CHOICES = [
        ("hero", "Hero / Inicio"),
        ("about", "Acerca de"),
        ("contact", "Contacto"),
        ("resources", "Recursos"),
        ("general", "General"),
    ]

    page_type = models.CharField(
        "Tipo de página", max_length=20, choices=PAGE_TYPE_CHOICES, default="general"
    )
    content = StreamField(
        [
            ("hero", HeroBlock()),
            ("about", AboutBlock()),
            ("contact", ContactBlock()),
            ("resources", ResourcesBlock()),
            ("rich_text", RichTextBlock(label="Texto enriquecido")),
        ],
        blank=True,
        use_json_field=True,
        verbose_name="Contenido",
    )

    content_panels = Page.content_panels + [
        FieldPanel("page_type"),
        FieldPanel("content"),
    ]

    class Meta:
        verbose_name = "Página Raíz Sur"
        verbose_name_plural = "Páginas Raíz Sur"
