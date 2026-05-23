"""Admin paneli sozlamalari."""
from django.contrib import admin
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


class AttractionImageInline(admin.TabularInline):
    model = AttractionImage
    extra = 1


class ReviewInline(admin.TabularInline):
    model = Review
    extra = 0
    readonly_fields = ('created_at',)


@admin.register(Attraction)
class AttractionAdmin(admin.ModelAdmin):
    list_display = ('name', 'category', 'rating', 'is_featured', 'visit_count')
    list_filter = ('category', 'is_featured')
    search_fields = ('name', 'description')
    prepopulated_fields = {'slug': ('name',)}
    list_editable = ('is_featured',)
    inlines = [AttractionImageInline, ReviewInline]
    readonly_fields = ('visit_count', 'created_at', 'updated_at')


@admin.register(Hotel)
class HotelAdmin(admin.ModelAdmin):
    list_display = ('name', 'stars', 'rating', 'price_from')
    list_filter = ('stars',)
    search_fields = ('name', 'address')
    prepopulated_fields = {'slug': ('name',)}


@admin.register(Event)
class EventAdmin(admin.ModelAdmin):
    list_display = ('title', 'start_date', 'end_date', 'is_free')
    list_filter = ('is_free',)
    search_fields = ('title', 'description')
    prepopulated_fields = {'slug': ('title',)}
    date_hierarchy = 'start_date'


@admin.register(TouristRoute)
class TouristRouteAdmin(admin.ModelAdmin):
    list_display = ('name', 'duration_hours', 'distance_km', 'price_per_person')
    search_fields = ('name', 'description')
    prepopulated_fields = {'slug': ('name',)}
    filter_horizontal = ('attractions',)


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'subject', 'is_resolved', 'created_at')
    list_filter = ('is_resolved',)
    search_fields = ('name', 'email', 'subject')
    list_editable = ('is_resolved',)
    readonly_fields = ('created_at',)


@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = ('author_name', 'attraction', 'rating', 'is_approved', 'created_at')
    list_filter = ('is_approved', 'rating')
    search_fields = ('author_name', 'text')
    list_editable = ('is_approved',)


@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = (
        'customer_name', 'booking_type', 'item_name',
        'booking_date', 'guests', 'status', 'created_at',
    )
    list_filter = ('booking_type', 'status', 'booking_date')
    search_fields = ('customer_name', 'email', 'phone', 'item_name')
    list_editable = ('status',)
    readonly_fields = ('created_at',)
    date_hierarchy = 'booking_date'
