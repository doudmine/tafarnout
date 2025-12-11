/**
 * Centralized Image Paths
 * 
 * This file contains all image URLs used throughout the application.
 * To change an image, simply update the URL here and it will be reflected everywhere.
 */

// ============================================
// HERO & BACKGROUNDS
// ============================================
export const IMAGES = {
    // Hero section background
    heroBackground: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=2672&auto=format&fit=crop",

    // Page backgrounds
    menuBackground: "/images/boulangerie.jpg",
    galleryBackground: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=2000&auto=format&fit=crop",
    contactBackground: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=2000&auto=format&fit=crop",
    aboutBackground: "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?q=80&w=2000&auto=format&fit=crop",

    // ============================================
    // SPECIAL SECTIONS
    // ============================================

    // Special Offer section cake image
    specialOfferCake: "https://images.unsplash.com/photo-1562777717-dc6984f65a63?q=80&w=1000&auto=format&fit=crop",

    // About Teaser - The Baker image
    // TODO: Replace with your actual baker image, e.g., "/images/the-baker.jpg"
    theBaker: "/images/amina-1.jpg",

    // Amina (founder) portrait
    aminaPortrait: "/images/amina-2.jpg",

    // Chat widget Amina avatar
    aminaAvatar: "https://picsum.photos/seed/bakeramina/100/100",

    // ============================================
    // GALLERY PREVIEW (Home Page)
    // ============================================
    galleryPreview: {
        bakerKneading: "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?q=80&w=800&auto=format&fit=crop",
        pastries: "https://images.unsplash.com/photo-1623334044303-241021148842?q=80&w=800&auto=format&fit=crop",
        donuts: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?q=80&w=800&auto=format&fit=crop",
        croissantDetail: "https://images.unsplash.com/photo-1519340333755-56e9c1d04579?q=80&w=800&auto=format&fit=crop",
        breadShelf: "https://images.unsplash.com/photo-1612203985729-70726954388c?q=80&w=800&auto=format&fit=crop",
    },

    // ============================================
    // GALLERY PAGE
    // ============================================
    gallery: {
        bakerKneading: "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?q=80&w=800&auto=format&fit=crop",
        strawberryCake: "https://images.unsplash.com/photo-1623334044303-241021148842?q=80&w=800&auto=format&fit=crop",
        donuts: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?q=80&w=800&auto=format&fit=crop",
        bakeryInterior: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop",
        croissantLayers: "https://images.unsplash.com/photo-1519340333755-56e9c1d04579?q=80&w=800&auto=format&fit=crop",
        breadShelf: "https://images.unsplash.com/photo-1612203985729-70726954388c?q=80&w=800&auto=format&fit=crop",
        shopFront: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800&auto=format&fit=crop",
        tafarnoutBread: "/images/tafarnout.jpg",
        servingCustomers: "https://images.unsplash.com/photo-1583332130317-330100341395?q=80&w=800&auto=format&fit=crop",
        chocolateTart: "https://images.unsplash.com/photo-1551529834-525807d6b4f3?q=80&w=800&auto=format&fit=crop",
    },

    // ============================================
    // ABOUT PAGE
    // ============================================
    about: {
        oven: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop",
        bread: "https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?q=80&w=800&auto=format&fit=crop",
        shopFront: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800&auto=format&fit=crop",
    },

    // ============================================
    // MENU ITEMS (Product Images)
    // ============================================
    products: {
        traditionalTafarnout: "/images/tafarnout.jpg",
        msamen: "/images/msemen-bread.jpg",
        gazelleHorns: "/images/gazeel-horns.jpg",
        croissant: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=800&auto=format&fit=crop",
        raspberryTartlet: "/images/raspberry-tart.jpg",
        mintTea: "/images/atay.jpg",
        painAuChocolat: "/images/viennoiserie.jpg",
        chebakia: "/images/chebakia.jpg",
        noussNouss: "/images/nouss-nouss.jpeg",
        batbout: "/images/batbout.jpg",
        chocolateTart: "/images/Royal-chocolat.jpg",
        orangeJuice: "https://images.unsplash.com/photo-1613478223719-2ab802602423?q=80&w=800&auto=format&fit=crop",
    },
};

// Export gallery images as an array for easy mapping
export const GALLERY_IMAGES = [
    { src: IMAGES.gallery.bakerKneading, category: "Moments", alt: "Baker Kneading" },
    { src: IMAGES.gallery.strawberryCake, category: "Pastries", alt: "Strawberry Cake" },
    { src: IMAGES.gallery.donuts, category: "Pastries", alt: "Donuts" },
    { src: IMAGES.gallery.bakeryInterior, category: "Interior", alt: "Bakery Interior" },
    { src: IMAGES.gallery.croissantLayers, category: "Pastries", alt: "Croissant Layers" },
    { src: IMAGES.gallery.breadShelf, category: "Breads", alt: "Bread shelf" },
    { src: IMAGES.gallery.shopFront, category: "Interior", alt: "Shop Front" },
    { src: IMAGES.products.traditionalTafarnout, category: "Breads", alt: "Tafarnout Bread" },
    { src: IMAGES.gallery.servingCustomers, category: "Moments", alt: "Serving Customers" },
    { src: IMAGES.products.chocolateTart, category: "Pastries", alt: "Chocolate Tart" },
];
