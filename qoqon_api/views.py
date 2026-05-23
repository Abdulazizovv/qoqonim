"""DRF viewsets va API endpointlari."""
from django.db.models import Sum
from django.shortcuts import get_object_or_404
from rest_framework import viewsets, mixins, status, filters
from rest_framework.decorators import action, api_view
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend

from .models import (
    Attraction,
    Hotel,
    Event,
    TouristRoute,
    ContactMessage,
    Booking,
)
from .serializers import (
    AttractionListSerializer,
    AttractionDetailSerializer,
    HotelSerializer,
    EventSerializer,
    TouristRouteSerializer,
    ContactMessageSerializer,
    BookingSerializer,
    StatsSerializer,
)


class AttractionViewSet(viewsets.ReadOnlyModelViewSet):
    """Joylar uchun read-only API."""
    queryset = Attraction.objects.all()
    lookup_field = 'slug'
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['category', 'is_featured']
    search_fields = ['name', 'short_description', 'description']
    ordering_fields = ['rating', 'visit_count', 'name', 'created_at']

    def get_serializer_class(self):
        if self.action in ('retrieve',):
            return AttractionDetailSerializer
        return AttractionListSerializer

    @action(detail=False, methods=['get'])
    def featured(self, request):
        qs = self.get_queryset().filter(is_featured=True)[:6]
        serializer = AttractionListSerializer(qs, many=True, context={'request': request})
        return Response(serializer.data)

    @action(detail=True, methods=['post'], url_path='increment_visit')
    def increment_visit(self, request, slug=None):
        attraction = self.get_object()
        attraction.visit_count = (attraction.visit_count or 0) + 1
        attraction.save(update_fields=['visit_count'])
        return Response({'visit_count': attraction.visit_count})


class HotelViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Hotel.objects.all()
    serializer_class = HotelSerializer
    lookup_field = 'slug'
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['stars']
    search_fields = ['name', 'address']
    ordering_fields = ['rating', 'price_from', 'stars']


class EventViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Event.objects.all()
    serializer_class = EventSerializer
    lookup_field = 'slug'
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['is_free']
    search_fields = ['title', 'description', 'location']
    ordering_fields = ['start_date', 'price']

    def get_queryset(self):
        qs = super().get_queryset()
        upcoming = self.request.query_params.get('upcoming')
        if upcoming in ('1', 'true', 'True'):
            from django.utils import timezone
            qs = qs.filter(end_date__gte=timezone.now())
        return qs


class TouristRouteViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = TouristRoute.objects.all()
    serializer_class = TouristRouteSerializer
    lookup_field = 'slug'
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['name', 'description']
    ordering_fields = ['duration_hours', 'distance_km', 'price_per_person']


class ContactMessageViewSet(mixins.CreateModelMixin, viewsets.GenericViewSet):
    """Faqat POST: tashrifchi xabar yuborishi mumkin."""
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer


class BookingViewSet(mixins.CreateModelMixin, viewsets.GenericViewSet):
    """Bron yaratish — POST only."""
    queryset = Booking.objects.all()
    serializer_class = BookingSerializer


@api_view(['GET'])
def stats_view(request):
    """Sayt statistikasi (hero stats paneli uchun)."""
    data = {
        'attractions_count': Attraction.objects.count(),
        'hotels_count': Hotel.objects.count(),
        'events_count': Event.objects.count(),
        'routes_count': TouristRoute.objects.count(),
        'total_visits': Attraction.objects.aggregate(s=Sum('visit_count'))['s'] or 0,
        'years_of_history': 2200,
        'annual_visitors': 150_000,
    }
    serializer = StatsSerializer(data)
    return Response(serializer.data)
