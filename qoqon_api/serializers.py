"""DRF serializerlari."""
from rest_framework import serializers
from .models import (
    Attraction,
    AttractionImage,
    Hotel,
    Event,
    TouristRoute,
    ContactMessage,
    Review,
    Booking,
)


class AttractionImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = AttractionImage
        fields = ('id', 'image', 'caption', 'order')


class ReviewSerializer(serializers.ModelSerializer):
    class Meta:
        model = Review
        fields = ('id', 'author_name', 'country', 'rating', 'text', 'avatar', 'created_at')
        read_only_fields = ('id', 'created_at')


class AttractionListSerializer(serializers.ModelSerializer):
    """Ro'yxat ko'rinishi uchun yengil serializer."""
    category_display = serializers.CharField(source='get_category_display', read_only=True)

    class Meta:
        model = Attraction
        fields = (
            'id', 'name', 'slug', 'short_description', 'image',
            'category', 'category_display', 'rating', 'is_featured',
            'latitude', 'longitude',
        )


class AttractionDetailSerializer(serializers.ModelSerializer):
    """To'liq tafsilot."""
    category_display = serializers.CharField(source='get_category_display', read_only=True)
    gallery = AttractionImageSerializer(many=True, read_only=True)
    reviews = serializers.SerializerMethodField()

    class Meta:
        model = Attraction
        fields = (
            'id', 'name', 'slug', 'short_description', 'description', 'image',
            'category', 'category_display', 'rating', 'entrance_fee',
            'opening_hours', 'address', 'transport_info',
            'latitude', 'longitude', 'is_featured', 'visit_count',
            'gallery', 'reviews', 'created_at', 'updated_at',
        )

    def get_reviews(self, obj):
        approved = obj.reviews.filter(is_approved=True)
        return ReviewSerializer(approved, many=True, context=self.context).data


class HotelSerializer(serializers.ModelSerializer):
    class Meta:
        model = Hotel
        fields = (
            'id', 'name', 'slug', 'description', 'stars', 'address',
            'image', 'price_from', 'rating', 'phone', 'website',
            'latitude', 'longitude',
        )


class EventSerializer(serializers.ModelSerializer):
    class Meta:
        model = Event
        fields = (
            'id', 'title', 'slug', 'description', 'image',
            'start_date', 'end_date', 'location', 'is_free', 'price',
        )


class TouristRouteSerializer(serializers.ModelSerializer):
    attractions = AttractionListSerializer(many=True, read_only=True)

    class Meta:
        model = TouristRoute
        fields = (
            'id', 'name', 'slug', 'description', 'image',
            'duration_hours', 'distance_km', 'price_per_person',
            'attractions',
        )


class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ('id', 'name', 'email', 'phone', 'subject', 'message', 'created_at')
        read_only_fields = ('id', 'created_at')


class BookingSerializer(serializers.ModelSerializer):
    booking_type_display = serializers.CharField(
        source='get_booking_type_display', read_only=True,
    )

    class Meta:
        model = Booking
        fields = (
            'id', 'booking_type', 'booking_type_display', 'item_name',
            'customer_name', 'email', 'phone',
            'booking_date', 'booking_time', 'guests', 'notes',
            'status', 'created_at',
        )
        read_only_fields = ('id', 'status', 'created_at', 'booking_type_display')


class StatsSerializer(serializers.Serializer):
    attractions_count = serializers.IntegerField()
    hotels_count = serializers.IntegerField()
    events_count = serializers.IntegerField()
    routes_count = serializers.IntegerField()
    total_visits = serializers.IntegerField()
    years_of_history = serializers.IntegerField()
    annual_visitors = serializers.IntegerField()
