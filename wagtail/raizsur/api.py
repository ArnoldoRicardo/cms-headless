from wagtail.api.v2.views import BaseAPIViewSet

from .models import Nodo, Proyecto, Convocatoria, SiteConfig


class NodoAPIViewSet(BaseAPIViewSet):
    model = Nodo
    body_fields = BaseAPIViewSet.body_fields + [
        "name", "slug", "description", "order",
    ]
    listing_default_fields = BaseAPIViewSet.listing_default_fields + [
        "name", "slug", "description", "order",
    ]


class ProyectoAPIViewSet(BaseAPIViewSet):
    model = Proyecto
    body_fields = BaseAPIViewSet.body_fields + [
        "title", "slug", "description", "long_description",
        "location", "year", "project_status", "texto_narrativo",
        "aliadas", "llamado_final", "nodos",
    ]
    listing_default_fields = BaseAPIViewSet.listing_default_fields + [
        "title", "slug", "description", "location", "year", "project_status", "nodos",
    ]


class ConvocatoriaAPIViewSet(BaseAPIViewSet):
    model = Convocatoria
    body_fields = BaseAPIViewSet.body_fields + [
        "title", "slug", "description", "external_link", "status",
    ]
    listing_default_fields = BaseAPIViewSet.listing_default_fields + [
        "title", "slug", "description", "external_link", "status",
    ]


class SiteConfigAPIViewSet(BaseAPIViewSet):
    model = SiteConfig
    body_fields = BaseAPIViewSet.body_fields + [
        "site_name", "tagline", "primary_color", "secondary_color", "footer_text",
    ]
    listing_default_fields = BaseAPIViewSet.listing_default_fields + [
        "site_name", "tagline", "primary_color", "secondary_color", "footer_text",
    ]
