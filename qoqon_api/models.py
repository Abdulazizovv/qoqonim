"""Qo'qon turizm portali ma'lumotlar modellari."""
from django.db import models
from django.utils.text import slugify


class Attraction(models.Model):
    """Tarixiy va madaniy joylar (saroylar, masjidlar, madrasalar va h.k.)."""

    CATEGORY_CHOICES = [
        ('history', 'Tarix'),
        ('religion', 'Din'),
        ('nature', 'Tabiat'),
        ('food', 'Taom'),
    ]

    name = models.CharField('Nomi', max_length=200)
    slug = models.SlugField('Slug', max_length=220, unique=True, blank=True)
    short_description = models.CharField('Qisqa tavsif', max_length=300, blank=True)
    description = models.TextField('To\'liq tavsif')
    image = models.ImageField('Asosiy rasm', upload_to='attractions/')
    category = models.CharField('Kategoriya', max_length=20, choices=CATEGORY_CHOICES, default='history')
    rating = models.DecimalField('Reyting', max_digits=3, decimal_places=1, default=0)
    entrance_fee = models.CharField('Kirish narxi', max_length=100, blank=True,
                                    help_text="Masalan: 20,000 so'm / 7 yoshgacha bepul")
    opening_hours = models.CharField('Ish vaqti', max_length=200, blank=True,
                                     help_text="Masalan: 09:00–18:00, Dushanba dam")
    address = models.CharField('Manzil', max_length=300, blank=True)
    transport_info = models.CharField('Transport', max_length=300, blank=True,
                                      help_text="Masalan: 4, 12, 18-avtobus")
    latitude = models.DecimalField('Kenglik', max_digits=10, decimal_places=7)
    longitude = models.DecimalField('Uzunlik', max_digits=10, decimal_places=7)
    is_featured = models.BooleanField('Tavsiya etilgan', default=False)
    visit_count = models.PositiveIntegerField('Tashriflar', default=0)
    created_at = models.DateTimeField('Yaratilgan', auto_now_add=True)
    updated_at = models.DateTimeField('Yangilangan', auto_now=True)

    class Meta:
        verbose_name = 'Joy'
        verbose_name_plural = 'Joylar'
        ordering = ['-is_featured', '-rating', 'name']

    def __str__(self):
        return self.name

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)


class AttractionImage(models.Model):
    """Joyga tegishli qo'shimcha rasmlar (galereya uchun)."""

    attraction = models.ForeignKey(Attraction, related_name='gallery', on_delete=models.CASCADE)
    image = models.ImageField('Rasm', upload_to='attractions/gallery/')
    caption = models.CharField('Izoh', max_length=200, blank=True)
    order = models.PositiveSmallIntegerField('Tartib', default=0)

    class Meta:
        verbose_name = 'Joy rasmi'
        verbose_name_plural = 'Joy rasmlari'
        ordering = ['order', 'id']

    def __str__(self):
        return f"{self.attraction.name} – {self.caption or self.id}"


class Hotel(models.Model):
    """Mehmonxonalar."""

    name = models.CharField('Nomi', max_length=200)
    slug = models.SlugField('Slug', max_length=220, unique=True, blank=True)
    description = models.TextField('Tavsif', blank=True)
    stars = models.PositiveSmallIntegerField('Yulduzlar', default=3)
    address = models.CharField('Manzil', max_length=300)
    image = models.ImageField('Rasm', upload_to='hotels/')
    price_from = models.DecimalField('Eng past narx (USD)', max_digits=8, decimal_places=2)
    rating = models.DecimalField('Reyting', max_digits=3, decimal_places=1, default=0)
    phone = models.CharField('Telefon', max_length=30, blank=True)
    website = models.URLField('Veb-sayt', blank=True)
    latitude = models.DecimalField('Kenglik', max_digits=10, decimal_places=7)
    longitude = models.DecimalField('Uzunlik', max_digits=10, decimal_places=7)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = 'Mehmonxona'
        verbose_name_plural = 'Mehmonxonalar'
        ordering = ['-rating', 'price_from']

    def __str__(self):
        return self.name

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)


class Event(models.Model):
    """Madaniy tadbirlar va festivallar."""

    title = models.CharField('Sarlavha', max_length=200)
    slug = models.SlugField('Slug', max_length=220, unique=True, blank=True)
    description = models.TextField('Tavsif')
    image = models.ImageField('Rasm', upload_to='events/')
    start_date = models.DateTimeField('Boshlanish')
    end_date = models.DateTimeField('Tugash')
    location = models.CharField('Joy', max_length=300)
    is_free = models.BooleanField('Bepul', default=True)
    price = models.DecimalField('Narx (so\'m)', max_digits=10, decimal_places=2, default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = 'Tadbir'
        verbose_name_plural = 'Tadbirlar'
        ordering = ['start_date']

    def __str__(self):
        return self.title

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)


class TouristRoute(models.Model):
    """Tayyor turizm marshrutlari."""

    name = models.CharField('Nomi', max_length=200)
    slug = models.SlugField('Slug', max_length=220, unique=True, blank=True)
    description = models.TextField('Tavsif')
    image = models.ImageField('Rasm', upload_to='routes/')
    duration_hours = models.DecimalField('Davomiyligi (soat)', max_digits=4, decimal_places=1)
    distance_km = models.DecimalField('Masofa (km)', max_digits=5, decimal_places=1)
    price_per_person = models.DecimalField('Kishi boshiga narx (USD)', max_digits=8, decimal_places=2, default=0)
    attractions = models.ManyToManyField(Attraction, related_name='routes', blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = 'Marshrut'
        verbose_name_plural = 'Marshrutlar'
        ordering = ['name']

    def __str__(self):
        return self.name

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)


class ContactMessage(models.Model):
    """Tashrifchilardan kelgan murojaatlar."""

    name = models.CharField('Ism', max_length=120)
    email = models.EmailField('Email')
    phone = models.CharField('Telefon', max_length=30, blank=True)
    subject = models.CharField('Mavzu', max_length=200)
    message = models.TextField('Xabar')
    is_resolved = models.BooleanField('Hal qilingan', default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = 'Murojaat'
        verbose_name_plural = 'Murojaatlar'
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.name} – {self.subject}"


class Booking(models.Model):
    """Mehmonxona / tur / restoran / ekskursiya bron qilish."""

    BOOKING_TYPE_CHOICES = [
        ('hotel', 'Mehmonxona'),
        ('tour', 'Tur paketi'),
        ('restaurant', 'Restoran'),
        ('excursion', 'Ekskursiya'),
    ]

    STATUS_CHOICES = [
        ('pending', 'Kutilmoqda'),
        ('confirmed', 'Tasdiqlangan'),
        ('cancelled', 'Bekor qilingan'),
    ]

    booking_type = models.CharField(
        'Bron turi', max_length=20, choices=BOOKING_TYPE_CHOICES,
    )
    item_name = models.CharField(
        'Tanlangan nom', max_length=200, blank=True,
        help_text='Masalan: "Palace View Regency" yoki "Hunarmandlar safari"',
    )
    customer_name = models.CharField('Mijoz', max_length=120)
    email = models.EmailField('Email')
    phone = models.CharField('Telefon', max_length=30, blank=True)
    booking_date = models.DateField('Sana')
    booking_time = models.TimeField('Vaqt', blank=True, null=True)
    guests = models.PositiveSmallIntegerField("Mehmonlar soni", default=1)
    notes = models.TextField('Qo\'shimcha izoh', blank=True)
    status = models.CharField(
        'Holat', max_length=20, choices=STATUS_CHOICES, default='pending',
    )
    created_at = models.DateTimeField('Yaratilgan', auto_now_add=True)

    class Meta:
        verbose_name = 'Bron'
        verbose_name_plural = 'Bronlar'
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.get_booking_type_display()} – {self.customer_name} ({self.booking_date})"


class Review(models.Model):
    """Joyga yozilgan izohlar."""

    attraction = models.ForeignKey(Attraction, related_name='reviews', on_delete=models.CASCADE)
    author_name = models.CharField('Muallif', max_length=120)
    country = models.CharField('Mamlakat', max_length=120, blank=True)
    rating = models.PositiveSmallIntegerField('Yulduzlar', default=5)
    text = models.TextField('Izoh')
    avatar = models.ImageField('Avatar', upload_to='reviews/', blank=True, null=True)
    is_approved = models.BooleanField('Tasdiqlangan', default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = 'Izoh'
        verbose_name_plural = 'Izohlar'
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.author_name} → {self.attraction.name}"
