/**
 * dmt.gourmet - Aplicación Web Responsive Completa
 * Incluye: Catálogo Infinito Recursivo, Carrito Seguro, Reservas con Productos/Servicios, Idioma ES/EN y WhatsApp.
 */
'use strict';

const COMPANY_WA_NUMBER = '5491121640633';
const CART_STORAGE_KEY = 'dmt_gourmet_cart_v1';

/**
 * FUENTE ÚNICA DE VERDAD DEL CATÁLOGO (ESCALABLE / INFINITO)
 * Para agregar infinitos productos o servicios en cualquier sección:
 * simplemente agrega nuevos objetos aquí con `section` ('menu' | 'congelados' | 'servicios')
 * y `category` (ej. 'menu-principal', 'cong-frutas', 'servicios').
 * El HTML, el Carrito y el Formulario de Reservas los incorporan automáticamente de forma recursiva.
 */
const CATALOG_DATA = [
  // ======================== 1. PLATOS PRINCIPALES ========================
  { id: 'mp-1', section: 'menu', category: 'menu-principal', name_es: 'Porción Costillas Glaseadas dmt.gourmet (300g)', name_en: '300g portion of Glazed Ribs – dmt.gourmet', desc_es: 'Costillar de cerdo cocido a baja temperatura con reducción de panela, papas rústicas y suero costeño.', desc_en: 'Slow-cooked pork ribs with panela reduction, rustic potatoes, and coastal sour cream.', price: 18500, isService: false, img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80' },
  { id: 'mp-2', section: 'menu', category: 'menu-principal', name_es: 'Porción Bife de Chorizo Criollo (300g)', name_en: 'Creole Ribeye Steak', desc_es: 'Corte seleccionado a las brasas acompañado de chimichurri de hierbas frescas y vegetales asados.', desc_en: 'Grilled prime steak served with fresh herb chimichurri and roasted seasonal vegetables.', price: 21000, isService: false, img: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=700&q=80' },
  { id: 'mp-3', section: 'menu', category: 'menu-principal', name_es: 'Tamales Colombianos',name_en: 'Colombia Tamales', desc_es: 'Tamales de Masa de Maíz o Arroz relleno de Pollo, Cerdo, verduras, especias y salsas. Envueltos en hoja de platano y hervidos.',desc_en: 'Tamales made with corn or rice dough, filled with chicken, pork, vegetables, spices, and sauces; wrapped in banana leaves and boiled.', price: 15240, isService: false, img: './images/tamal.jpeg' },
  { id: 'mp-4', section: 'menu', category: 'menu-principal', name_es: 'Porcion de Pechuga de Pollo Pure de Papa y Ensalada gourmet (300g)', name_en: 'Chicken breast portion, mashed potatoes, and gourmet salad (300g)', desc_es: 'Suprema de pollo, aliñada con especias y limon, acompañada de un pure de papa sueve y una ensalada mix vegetales frescos. ', desc_en: 'Chicken breast, seasoned with spices and lemon, served with smooth mashed potatoes and a salad of fresh mixed vegetables.', price: 15800, isService: false, img: './images/pechuga de pollo.jpeg' },

  // ======================== 2. STREET FOOD GOURMET ========================
  { id: 'ms-1', section: 'menu', category: 'menu-street', name_es: 'Deditos Listo para consumir (x12uni)', name_en: 'Pack 12 Semi-Hard Cheese Fingers', desc_es: 'Masa crocante de trigo rellena de baston de queso semiduro | Atún | Bocadillo| Carne | Jamón y Queso | Salchicha + 2 salsas.', desc_en: 'Crispy wheat dough filled with semi-hard cheese stick | Tuna | Snack| Meat | Ham and Cheese | Sausage + 2 sauces.', price: 22770, isService: false, img: './images/deditos.jpeg' },
  { id: 'ms-2', section: 'menu', category: 'menu-street', name_es: 'Pastelito Andino Listo para consumir (x6uni)', name_en: 'Andean Cupcake (x6un)', desc_es: 'Masa crocante de trigo rellena de carne | Pollo | Queso | Veruras | Queso y Bocadillo | Nutella | Chocolate + 1 salsa.', desc_en: 'Crispy wheat dough filled with meat | Chicken | Cheese | Vegetables | Cheese and Snack | Nutella | Chocolate + 1 sauce.', price: 14970, isService: false, img: './images/pastelitosx6.jpeg' },
  { id: 'ms-3', section: 'menu', category: 'menu-street', name_es: 'Arepa Rellena Gourmet Listo para consumir', name_en: 'Gourmet Stuffed Arepa', desc_es: 'Arepa asada de maíz blanco rellena Pollo en trozos | Carne en Trozos | Cerdo en Trozos, + Queso Duro Rallado, Lechuga, Tomate, Cebolla, Salsa de Tomate | Mayonesa  | Mostaza| Papas Pay  + 1 salsa.', desc_en: 'Roasted white corn arepa stuffed Chicken in pieces | Meat in Pieces | Pork in Pieces, + Grated Hard Cheese, Lettuce, Tomato, Onion, Tomato Sauce | Mayonnaise | Mustard| Potatoes Pay + 1 sauce.', price: 18860, isService: false, img: './images/arepas.png' },
  { id: 'ms-4', section: 'menu', category: 'menu-street', name_es: 'Pack Carimañolas Gourmet Listo para consumir (x6uni)', name_en: 'Gourmet Yuca Fritters', desc_es: 'Bocados crujientes de yuca artesanal rellenos de: Carne Picada | Pollo Desmechado | Atún | Queso | Cerdo Desmechado | Verduras todo sazonado con salsas y especias que le dan un sabor unico + 1 Salsa.', desc_en: 'Crispy, artisanal cassava bites filled with: Ground Beef | Shredded Chicken | Tuna | Cheese | Shredded Pork | Vegetables—all seasoned with sauces and spices that provide a unique flavor + 1 sauce.', price: 17020, isService: false, img: './images/carimañola.jpeg' },
  { id: 'ms-5', section: 'menu', category: 'menu-street', name_es: 'Pack Empanadas de Maíz Gourmet Listo para consumir (x6uni)', name_en: 'Gourmet Corn Empanadas', desc_es: 'Masa crujientes de maíz artesanal rellenos de: Carne Desmechada | Pollo Desmechado | Atún | Queso | Cerdo Desmechado | Verduras todo sazonado con salsas y especias que le dan un sabor unico.', desc_en: 'Crispy, artisanal cassava bites filled with: Ground Beef | Shredded Chicken | Tuna | Cheese | Shredded Pork | Vegetables—all seasoned with sauces and spices that provide a unique flavor.', price: 17870, isService: false, img: './images/empanadas.jpeg' },
  { id: 'ms-6', section: 'menu', category: 'menu-street', name_es: 'Pack Deditos Nutella | Chocolate Listo para consumir (x12uni)', name_en: 'Pack of 12 Nutella/chocolate finger-shaped treats ', desc_es: 'Masa crocante de trigo rellena de Nutella | Chocolate + 2 salsas', desc_en: 'Crispy wheat pastry filled with Nutella | Chocolate + 2 sauces.', price: 44970, isService: false, img: './images/dedito_nutella.jpeg' },
  { id: 'ms-7', section: 'menu', category: 'menu-street', name_es: 'Pack Kibbes Trigo Clasico Listo para consumir (x6uni)', name_en: 'Pack of 6 Classic Wheat Kibbeh ', desc_es: 'Una masa de trigo burgol condimentada rellena con carne picada saborizada con baharat. Luego, se fríen generando una corteza crujiente y un relleno pleno de sabor. Elaborados con Trigo burgol, harina, pan rallado, carne picada, cebolla, sal, aceite, pimentón, comino, baharat y canela', desc_en: 'A shell made of bulgur wheat—gently seasoned—filled with ground meat flavored with *baharat*. These are then fried, creating a crispy crust and a filling packed with flavor. Made with bulgur wheat, flour, breadcrumbs, ground meat, onion, salt, oil, paprika, cumin, *baharat*, and cinnamon.', price: 32670, isService: false, img: './images/kibbes.jpeg' },
  { id: 'ms-8', section: 'menu', category: 'menu-street', name_es: 'Chipa Clasica (500g) Listo para consumir', name_en: 'Classic Team (500g) ', desc_es: 'Masa crecante por fuera y suave por dentro, elaborado con harina de  yuca, maicena, combinacion de quesos, huevo, sal y leche.', desc_en: 'Dough that is crispy on the outside and soft on the inside, made with cassava flour, cornstarch, a blend of cheeses, egg, salt, and milk.', price: 18470, isService: false, img: './images/chipa.jpeg' },
  { id: 'ms-9', section: 'menu', category: 'menu-street', name_es: 'Pack Almojabanas Clasicas Listo para consumir (x6uni)', name_en: 'Pack of 6 Classic Almojabanas ', desc_es: 'Panecillos suaves y esponjosos hechos principalmente con queso fresco (como cuajada o campesino) y harina de maíz, pensados para desayunar.', desc_en: 'Soft, fluffy rolls made primarily with fresh cheese (such as *cuajada* or *queso campesino*) and corn flour, intended for breakfast.', price: 20270, isService: false, img: './images/almojabanas.jpeg' },

  // ======================== 3. ENSALADAS ========================
  { id: 'me-1', section: 'menu', category: 'menu-ensaladas', name_es: 'Ensalada Fria Pollo', name_en: 'Cold Chicken Salad', desc_es: 'Pollo desmechado hervido, papa cocida, manzana verde, manzana roja, cebolla blanca, mayonesa, creme de leche, sal y especias.', desc_en: 'Boiled shredded chicken, cooked potato, green apple, red apple, white onion, mayonnaise, heavy cream, salt, and spices.', price: 13200, isService: false, img: './images/ensalada_fria.jpeg' },
  { id: 'me-2', section: 'menu', category: 'menu-ensaladas', name_es: 'Ensalada César con Pollo Grillado', name_en: 'Grilled Chicken Caesar Salad', desc_es: 'Hojas verdes hidropónicas, pechuga a la plancha, croutons artesanales y lascas de parmesano.', desc_en: 'Hydroponic romaine lettuce, grilled chicken breast, artisan croutons, and parmesan shavings.', price: 12500, isService: false, img: './images/cesar.jpeg' },
  { id: 'me-3', section: 'menu', category: 'menu-ensaladas', name_es: 'Bowl Tropical Fruta Estación', name_en: 'Tropical Seasonal Fruit Bowl', desc_es: ' Mix Fresas, manzana roja, manzana verde, pera, mango, papaya, anana, melon helado y salsa de fresa o chocolate.', desc_en: 'A mix of strawberries, red apple, green apple, pear, mango, papaya, pineapple, and melon, served chilled with a strawberry or chocolate sauce.', price: 12900, isService: false, img: './images/frutas.jpeg' },
  { id: 'me-4', section: 'menu', category: 'menu-ensaladas', name_es: 'Ensalada de Quinoa y Proteinas', name_en: 'Quinoa and Protein Salad', desc_es: 'Mezcla de sabores y colores quinoa, palta, tomate, morronm queso, huevo, verdeo,aceite de oliva, jugo de limon, sal y pimienta.', desc_en: 'A blend of flavors and colors: quinoa, avocado, tomato, bell pepper, cheese, egg, green onion, olive oil, lemon juice, salt, and pepper.', price: 11900, isService: false, img: './images/ensalada quinoa.jpeg' },

  // ======================== 4. SOPAS | GUISOS ========================
  { id: 'mso-1', section: 'menu', category: 'menu-sopas', name_es: 'Porción de Sopa Frijol (250ml)', name_en: 'Beans (250ml)', desc_es: 'Sopa semi cremosa frijoles cargamanto, rojos o pintos, hogao/guiso tomate, cebolla larga, abezona, ajo, aceite, plátano verde o maduro, zanahoria, cilantro y especias como comino, sal, pimienta y achiote.', desc_en: 'A semi-creamy soup made with Cargamanto, red, or pinto beans; a *hogao* (a savory sauce of tomato, scallion, garlic, and oil); green or ripe plantain; carrot; cilantro; and spices such as cumin, salt, pepper, and achiote.', price: 3500, isService: false, img: './images/frijol.jpeg' },
  { id: 'mso-2', section: 'menu', category: 'menu-sopas', name_es: 'Porción de Sopa Pollo  (250ml)', name_en: 'Serving of Chicken Soup (250ml)', desc_es: 'Caldo sustancioso de res, cerdo y pollo con yuca, plátano verde, cilantro y arroz blanco.', desc_en: 'Hearty beef, pork, and chicken broth with yuca, green plantain, cilantro, and white rice.', price: 16000, isService: false, img: './images/sopapollo.jpeg' },
  { id: 'mso-3', section: 'menu', category: 'menu-sopas', name_es: 'Porción de sopa Trifasico de carnes (250ml)', name_en: 'Serving of Trifásico meat soup (250ml)', desc_es: 'sopa tradicional que combina tres carnes res, cerdo y pollo o gallina que combinados con plátano verde,papa, zanahoria, apio, mazorca, ajo, ají cebolla, especias y limon.', desc_en: 'A traditional soup that combines three types of meat—beef, pork, and chicken (or hen)—along with green plantain, potato, carrot, celery, corn on the cob, garlic, chili pepper, onion, spices, and lime.', price: 10800, isService: false, img: './images/trifasico.jpeg' },
  { id: 'mso-4', section: 'menu', category: 'menu-sopas', name_es: 'Porción Guiso de Lentejas de la Abuela (250ml)', name_en: 'Portion of Grandma’s Lentil Stew (250ml)', desc_es: 'Lentejas seleccionadas cocidas lentamente con chorizo artesanal, panceta ahumada y vegetales.', desc_en: 'Slow-cooked lentils with artisan chorizo, smoked bacon, and root vegetables.', price: 13900, isService: false, img: './images/lentejas.jpeg' },

  // ======================== 5. PASTELERÍA ========================
  { id: 'mpa-1', section: 'menu', category: 'menu-pasteleria', name_es: 'Galletas de Limón Colombianas Artesanales (x10uni)', name_en: 'Artisan Lemon Cookies (6 pcs)', desc_es: 'Galletas crocantes por fuera y suaves por dentro con ralladura de limón fresco y glaseado cítrico.', desc_en: 'Crispy-edged soft lemon cookies made with fresh zest and light citrus glaze.', price: 6470, isService: false, img: './images/glimon.jpeg' },
  { id: 'mpa-2', section: 'menu', category: 'menu-pasteleria', name_es: 'Porción Torta Tres Leches de Autor', name_en: 'Signature Tres Leches Cake', desc_es: 'Bizcochuelo esponjoso bañado en tres leches con merengue flameado y toque de canela.', desc_en: 'Sponge cake soaked in three milks topped with torched meringue and a touch of cinnamon.', price: 8900, isService: false, img: './images/torta_tres_leches.jpeg' },
  { id: 'mpa-3', section: 'menu', category: 'menu-pasteleria', name_es: 'Porción Cheesecake de Maracuyá y Mango', name_en: 'Passion Fruit & Mango Cheesecake', desc_es: 'Base crocante de galleta, crema suave de queso y reducción natural de frutas tropicales.', desc_en: 'Crunchy biscuit crust, smooth cream cheese filling, and natural tropical fruit reduction.', price: 9400, isService: false, img: './images/cheeskace_maracuya_mango.jpeg' },
  { id: 'mpa-4', section: 'menu', category: 'menu-pasteleria', name_es: 'Mini Pasta Frola', name_en: 'Pasta Frola', desc_es: 'Centro fundido de mermelada fresas artesanal, base de harina de  trigo suave y crocante aromatizada con especias.', desc_en: 'A molten center of artisanal strawberry jam, set on a soft yet crisp wheat-flour base infused with spices.', price: 9200, isService: false, img: './images/pasta_frola.jpeg' },
  { id: 'mpa-5', section: 'menu', category: 'menu-pasteleria', name_es: 'Mini Tarta de Ricota', name_en: 'Ricotta Cake', desc_es: 'Masa de trigo suave y quebrada, perfumada con especias, Relleno de ricota una mezcla de queso crema, huevo, crema de leche, vainilla, limon y azúcar.', desc_en: 'Soft, crumbly wheat pastry scented with spices; ricotta filling—a blend of cream cheese, egg, heavy cream, vanilla, lemon, and sugar.', price: 10370, isService: false, img: './images/torta_ricota.jpeg' },

  // ======================== 6. MUNDO MAR ========================
  //{ id: 'mm-1', section: 'menu', category: 'menu-mar', name_es: 'Salmón del Atlántico & Vino Blanco', name_en: 'Atlantic Salmon & White Wine', desc_es: 'Filete de salmón rosado sellado a la plancha con espárragos tiernos y mantequilla de limón.', desc_en: 'Pan-seared Atlantic salmon fillet with tender asparagus and lemon white wine butter.', price: 23500, isService: false, img: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=700&q=80' },
  //{ id: 'mm-2', section: 'menu', category: 'menu-mar', name_es: 'Ceviche Caribeño de Pesca Blanca', name_en: 'Caribbean White Fish Ceviche', desc_es: 'Cubos de pesca fresca marinados en leche de tigre cítrica, cebolla morada, cilantro y chips de plátano.', desc_en: 'Fresh white fish marinated in citrus tiger milk, red onion, cilantro, and plantain chips.', price: 16800, isService: false, img: 'https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?auto=format&fit=crop&w=700&q=80' },
  //{ id: 'mm-3', section: 'menu', category: 'menu-mar', name_es: 'Linguine Frutti di Mare', name_en: 'Seafood Linguine', desc_es: 'Pasta al dente salteada con langostinos, mejillones, calamares, ajo confitado y vino blanco.', desc_en: 'Al dente pasta tossed with prawns, mussels, calamari, confit garlic, and white wine.', price: 19800, isService: false, img: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=700&q=80' },
  //{ id: 'mm-4', section: 'menu', category: 'menu-mar', name_es: 'Cazuela de Mariscos al Coco', name_en: 'Coconut Seafood Casserole', desc_es: 'Mixtura de mariscos cocidos en leche de coco natural, pimientos asados y arroz con coco.', desc_en: 'Mixed seafood simmered in natural coconut milk, roasted peppers, and coconut rice.', price: 21500, isService: false, img: 'https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=700&q=80' },

  // ======================== CONGELADOS: 1. FRUTAS Y VERDURAS ========================
  { id: 'cf-1', section: 'congelados', category: 'cong-frutas', name_es: 'Yuca Entera (500g)', name_en: 'Natural Passion Fruit Pulp', desc_es: 'Yuca entera Verdura 100% natural seleccionada y ultracongelada para todo tipo de preparacion.', desc_en: '100% natural selected fruit pulp flash-frozen for juices, desserts, and cocktails.', price: 3470, isService: false, img: './images/YUCAENTET.jpeg' },
  { id: 'cf-2', section: 'congelados', category: 'cong-frutas', name_es: 'Fresas | Frutilla (500g)', name_en: 'Patagonian Red Berries Mix (500g)', desc_es: 'Frutillas enteras Frutas 100% natural seleccionada y ultracongelada para todo tipo de preparacion, smoothies o pastelería.', desc_en: 'Whole raspberries, blackberries, blueberries, and strawberries ready for smoothies or baking.', price: 7460, isService: false, img: './images/fresaet.jpeg' },
  { id: 'cf-3', section: 'congelados', category: 'cong-frutas', name_es: 'Morrón Rojo en Julianas (500g)', name_en: 'Peeled & Cut Yuca Ready to Cook (1 Kg)', desc_es: 'Morrón Verdura 100% natural seleccionada y ultracongelada para todo tipo de preparacion', desc_en: 'Fresh selected yuca, peeled and cut into sticks ready to boil or fry.', price: 5270, isService: false, img: './images/MORRONJUET.jpeg' },
  { id: 'cf-4', section: 'congelados', category: 'cong-frutas', name_es: 'Bananas (500g)', name_en: 'Bananas (500g)', desc_es: 'Bananas Fruta 100% natural seleccionada y ultracongelada para todo tipo de preparacion congeladas para usar en postres o licuados.', desc_en: 'Blanched broccoli, baby carrots, green beans, and bell peppers ready for pan-searing.', price: 3970, isService: false, img: './images/BANANAET.jpeg' },
  { id: 'cf-5', section: 'congelados', category: 'cong-frutas', name_es: 'Ananá en Rodajas (500g)', name_en: 'Ananá (500g)', desc_es: 'Rodajas de ananá Fruta 100% natural seleccionada y ultracongelada para todo tipo de preparacion congeladas para usar en postres, mermeladas o licuados.', desc_en: 'Pineapple slices: 100% natural, hand-selected fruit that has been flash-frozen—perfect for a variety of uses, including desserts, jams, or smoothies.', price: 3970, isService: false, img: './images/ANANA.jpeg' },

  // ======================== CONGELADOS: 2. BOCADITOS Y PANIFICADOS ========================
  { id: 'cb-1', section: 'congelados', category: 'cong-bocaditos', name_es: 'Pack Almojabanas Clasicas  (x20uni) ', name_en: 'Semi-Hard Cheese Sticks Pack (12 pcs)', desc_es: 'Panecillos suaves y esponjosos hechos principalmente con queso fresco (como cuajada o campesino) y harina de maíz, pensados para desayunar.', desc_en: 'Soft, fluffy rolls made primarily with fresh cheese (such as *cuajada* or *queso campesino*) and corn flour, intended for breakfast.', price: 20970, isService: false, img: './images/ALMOEMPA.jpeg' },
  { id: 'cb-2', section: 'congelados', category: 'cong-bocaditos', name_es: 'Pack Mini Empanadas de Carne Picada (x12uni)', name_en: 'Minced Beef Empanadas Pack (12 pcs)', desc_es: 'Receta tradicional con masa de maíz amarillo crocante. Ultracongeladas individualmente.', desc_en: 'Traditional recipe with crispy yellow corn crust. Individually flash-frozen.', price: 14200, isService: false, img: './images/empanada carne eti.jpeg' },
  { id: 'cb-3', section: 'congelados', category: 'cong-bocaditos', name_es: 'Pack Carimañolas Carne (x5uni).', desc_es: 'Masa de Yuca con relleno de carne y verduras ideal para hornear, freir.', desc_en: 'Traditional yuca starch and fresh cheese rolls ready for the oven.', price: 9800, isService: false, img: './images/CARIMAÑOLA DE CARNE PICADA.jpeg' },
  { id: 'cb-4', section: 'congelados', category: 'cong-bocaditos', name_es: 'Pack Deditos de Queso (x12uni).', name_en: 'Beef & Bulgur Kibbeh Pack (10 pcs)', desc_es: 'Masa de trigo seleccionada rellena de quese semiduro idael para freír u hornear.', desc_en: 'Crispy outside and juicy inside, seasoned with fresh mint and aromatic spices.', price: 12400, isService: false, img: './images/deditosqueso12.jpeg' },
  { id: 'cb-4', section: 'congelados', category: 'cong-bocaditos', name_es: 'Pack Kibbes Trigo Clasico (x6uni) ', name_en: 'Pack of 6 Classic Wheat Kibbeh ', desc_es: 'Una masa de trigo burgol condimentada rellena con carne picada saborizada con baharat. Luego, se fríen generando una corteza crujiente y un relleno pleno de sabor. Elaborados con Trigo burgol, harina, pan rallado, carne picada, cebolla, sal, aceite, pimentón, comino, baharat y canela', desc_en: 'A shell made of bulgur wheat—gently seasoned—filled with ground meat flavored with *baharat*. These are then fried, creating a crispy crust and a filling packed with flavor. Made with bulgur wheat, flour, breadcrumbs, ground meat, onion, salt, oil, paprika, cumin, *baharat*, and cinnamon.', price: 23670, isService: false, img: './images/KIBBET CONGELADO.jpeg' },

  // ======================== CONGELADOS: 3. PLATOS PREPARADOS ========================
  { id: 'cp-1', section: 'congelados', category: 'cong-platos', name_es: 'Pizza grande de Jamón, Queso y Aceitunas 8 Porciones (x1)', name_en: 'Semi-Hard Cheese Sticks Pack (12 pcs)', desc_es: 'Masa suave y esponjosa con una capa de pasta de tomate de la casa, queso, jamón acompanado de aceitinas.', desc_en: 'Ready to bake or fry in 7 minutes. Generous semi-hard cheese filling.', price: 19500, isService: false, img: './images/Pizzaet.jpeg' },
  //{ id: 'cp-2', section: 'congelados', category: 'cong-platos', name_es: 'Lasagna Bolognesa Artesanal (650g)', name_en: 'Artisan Bolognese Lasagna (650g)', desc_es: 'Capas de pasta fresca, ragú de carne cocido 4 horas, salsa bechamel y queso gratinado.', desc_en: 'Fresh pasta layers, 4-hour slow-cooked beef ragu, bechamel, and gratinated cheese.', price: 13800, isService: false, img: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=700&q=80' },
 // { id: 'cp-3', section: 'congelados', category: 'cong-platos', name_es: 'Pastel de Papa y Carne Braseada', name_en: 'Braised Beef Shepherd Pie', desc_es: 'Puré cremoso de papa con base de carne desmechada en su jugo y costra dorada.', desc_en: 'Creamy mashed potatoes over slow-braised shredded beef with a golden crust.', price: 12900, isService: false, img: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=700&q=80' },
  //{ id: 'cp-4', section: 'congelados', category: 'cong-platos', name_es: 'Arroz con Pollo Criollo (2 Porciones)', name_en: 'Creole Chicken & Rice (2 Servings)', desc_es: 'Arroz saborizado con azafrán natural, pechuga desmechada, arvejas y pimientos asados.', desc_en: 'Saffron-infused rice with shredded chicken breast, sweet peas, and roasted peppers.', price: 11900, isService: false, img: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=700&q=80' },

  // ======================== CONGELADOS: 4. CARNES Y EMBUTIDOS ========================
  //{ id: 'cc-1', section: 'congelados', category: 'cong-carnes', name_es: 'Chorizo Santarrosano Artesanal (x6)', name_en: 'Artisan Pork Chorizo Sausages (6 pcs)', desc_es: 'Elaborados con cortes magros de cerdo, cebolla larga y especias naturales sin nitritos.', desc_en: 'Made with lean pork cuts, scallions, and natural spices with no added nitrites.', price: 11500, isService: false, img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80' },
 // { id: 'cc-2', section: 'congelados', category: 'cong-carnes', name_es: 'Hamburguesas Gourmet Blend (x4)', name_en: 'Gourmet Beef Blend Burgers (4 pcs)', desc_es: 'Medallones de 180g de roast beef y tapa de asado envasados al vacío.', desc_en: '180g prime beef patties vacuum-sealed to preserve juiciness.', price: 12800, isService: false, img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80' },
 // { id: 'cc-3', section: 'congelados', category: 'cong-carnes', name_es: 'Carne Desmechada Sazonada (500g)', name_en: 'Seasoned Shredded Beef (500g)', desc_es: 'Lista para calentar y rellenar arepas, tacos, empanadas o acompañar con arroz.', desc_en: 'Ready to heat and fill arepas, tacos, empanadas, or serve alongside rice.', price: 10900, isService: false, img: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=700&q=80' },
  //{ id: 'cc-4', section: 'congelados', category: 'cong-carnes', name_es: 'Albóndigas de Res en Salsa Pomodoro', name_en: 'Beef Meatballs in Pomodoro Sauce', desc_es: 'Albóndigas caseras jugosas listas para acompañar tus pastas favoritas.', desc_en: 'Juicy homemade beef meatballs ready to pair with your favorite pasta.', price: 11200, isService: false, img: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=700&q=80' },

  // ======================== CONGELADOS: 5. MASAS Y BASES ========================
  //{ id: 'cm-1', section: 'congelados', category: 'cong-masas', name_es: 'Arepas de Maíz Blanco Pelado (x10)', name_en: 'Peeled White Corn Arepas (10 pcs)', desc_es: '100% maíz natural molido en piedra, sin harinas refinadas ni conservantes.', desc_en: '100% natural stone-ground white corn, free from refined flours and preservatives.', price: 6900, isService: false, img: 'https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?auto=format&fit=crop&w=700&q=80' },
  //{ id: 'cm-2', section: 'congelados', category: 'cong-masas', name_es: 'Arepas de Choclo Dulce con Queso (x6)', name_en: 'Sweet Corn & Cheese Arepas (6 pcs)', desc_es: 'Tiernas arepas de maíz dulce con abundante queso fresco en su interior.', desc_en: 'Tender sweet yellow corn arepas filled with generous fresh cheese.', price: 8400, isService: false, img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=80' },
  //{ id: 'cm-3', section: 'congelados', category: 'cong-masas', name_es: 'Discos de Masa de Maíz para Empanadas (x24)', name_en: 'Corn Empanada Dough Discs (24 pcs)', desc_es: 'Masa lista para rellenar y lograr el dorado crocante perfecto.', desc_en: 'Ready-to-fill corn dough discs for an authentic golden crunch.', price: 6200, isService: false, img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=700&q=80' },
  //{ id: 'cm-4', section: 'congelados', category: 'cong-masas', name_es: 'Base de Masa Madre para Pizza (x3)', name_en: 'Sourdough Pizza Crusts (3 pcs)', desc_es: 'Pre-pizzas fermentadas 48 horas, crujientes y aireadas listas para hornear.', desc_en: '48-hour fermented sourdough crusts, airy and crisp, ready for your toppings.', price: 7800, isService: false, img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80' },

  // ======================== SERVICIOS ========================
  { id: 'srv-1', section: 'servicios', category: 'servicios', name_es: 'Chef Privado a Domicilio', name_en: 'Private In-Home Chef', desc_es: 'Experiencia gastronómica exclusiva en tu hogar: preparación en vivo, emplatado gourmet y limpieza de cocina.', desc_en: 'Exclusive dining experience at home: live cooking, gourmet plating, and full kitchen cleanup.', price: 235040, isService: true, img: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=700&q=80' },
  { id: 'srv-2', section: 'servicios', category: 'servicios', name_es: 'Catering para Eventos Sociales', name_en: 'Social Events Catering', desc_es: 'Estación de finger food gourmet, bocaditos calientes y atención de camareros para cumpleaños y bodas.', desc_en: 'Gourmet finger food station, hot appetizers, and waitstaff service for birthdays and weddings.', price: 78060, isService: true, img: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=700&q=80' },
  { id: 'srv-3', section: 'servicios', category: 'servicios', name_es: 'Coffee Break & Catering Corporativo', name_en: 'Corporate Coffee Break & Catering', desc_es: 'Pastelería artesanal, café de especialidad y opciones saladas para reuniones ejecutivas y jornadas.', desc_en: 'Artisan pastries, specialty coffee, and savory bites for executive meetings and workshops.', price: 72030, isService: true, img: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=700&q=80' },
  { id: 'srv-4', section: 'servicios', category: 'servicios', name_es: 'Asesoría y Diseño de Cartas Gastronómicas', name_en: 'Culinary Menu Consulting', desc_es: 'Desarrollo de recetas, estandarización de costos y capacitación de brigadas para locales gastronómicos.', desc_en: 'Recipe development, cost standardization, and kitchen staff training for food businesses.', price: 68070, isService: true, img: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=700&q=80' }
];

// Definición declarativa de subsecciones por sección (escalable a infinitas categorías y productos)
const SECTION_SCHEMA = Object.freeze({
  menu: [
    { id: 'menu-principal', i18nKey: 'menu_1' },
    { id: 'menu-street', i18nKey: 'menu_2' },
    { id: 'menu-ensaladas', i18nKey: 'menu_3' },
    { id: 'menu-sopas', i18nKey: 'menu_4' },
    { id: 'menu-pasteleria', i18nKey: 'menu_5' },
    { id: 'menu-mar', i18nKey: 'menu_6' }
  ],
  congelados: [
    { id: 'cong-frutas', i18nKey: 'frozen_1' },
    { id: 'cong-bocaditos', i18nKey: 'frozen_2' },
    { id: 'cong-platos', i18nKey: 'frozen_3' },
    { id: 'cong-carnes', i18nKey: 'frozen_4' },
    { id: 'cong-masas', i18nKey: 'frozen_5' }
  ],
  servicios: [
    { id: 'servicios', i18nKey: null }
  ]
});

// Índice inmutable de acceso O(1) para carrito y reservas
const ITEMS_MAP = Object.freeze(
  CATALOG_DATA.reduce((acc, item) => {
    acc[item.id] = Object.freeze({ ...item });
    return acc;
  }, {})
);

const I18N = {
  es: {
    nav_home: 'Inicio', nav_menu: 'Menú ▾', nav_frozen: 'Congelados ▾', nav_services: 'Servicios',
    nav_about: 'Nosotros', nav_faq: 'Preguntas Frecuentes', nav_contact: 'Contacto', nav_reserve: 'Reserva Tu Pedido',
    menu_1: '1. Platos Principales', menu_2: '2. Street Food Gourmet', menu_3: '3. Ensaladas',
    menu_4: '4. Sopas | Guisos', menu_5: '5. Pastelería', menu_6: '6. Mundo Mar',
    frozen_1: '1. Frutas y Verduras', frozen_2: '2. Bocaditos y Panificados', frozen_3: '3. Platos Preparados',
    frozen_4: '4. Carnes y Embutidos', frozen_5: '5. Masas y Bases',
    brand_slogan: 'CULTURA Y TRADICIÓN QUE SE DISFRUTA EN CADA BOCADO',
    hero_tag_1: 'GASTRONOMÍA & TRADICIÓN', hero_btn_menu: 'Explorar Menú',
    hero_tag_2: 'EXPERIENCIAS Y EVENTOS', hero_title_2: 'Catering de Autor y Cenas Privadas',
    hero_desc_2: 'Llevamos la excelencia de nuestra cocina directamente a tus celebraciones familiares y corporativas.',
    hero_btn_services: 'Ver Servicios', hero_tag_3: 'LÍNEA CONGELADOS ARTESANALES',
    hero_title_3: 'Sabores Auténticos Listos en Minutos',
    hero_desc_3: 'Empanadas, deditos de queso, carimañolas y platos preparados ultracongelados sin conservantes.',
    hero_btn_frozen: 'Ver Congelados',
    moments_title: 'Creado para momentos gastronómicos inolvidables',
    moments_subtitle: 'Disfruta de menús cuidadosamente seleccionados, ingredientes locales frescos y un servicio impecable diseñado para cada celebración.',
    moments_btn_reserve: 'Reservar Pedido', moments_btn_online: 'Pedir Online',
    moments_review_text: '"+500 clientes felices destacan nuestra sazón auténtica y puntualidad."',
    moments_badge_tag: 'ESPECIALIDAD DE LA CASA', moments_badge_name: 'Costillas Glaseadas & Guarnición Criolla',
    about_eyebrow: '✦ CREADO CON PASIÓN ✦', about_title: 'Una experiencia gastronómica más allá de las expectativas',
    about_subtitle: 'Combinamos ingredientes frescos seleccionados, recetas tradicionales con técnica de autor y una presentación elegante para ofrecer un sabor memorable en cada bocado.',
    about_locations_tag: 'NUESTRA VISION A FUTURO', about_map_btn: 'Ver Ubicaciones',
    pillar_1_title: 'Ingredientes Premium', pillar_1_desc: 'Seleccionamos materias primas frescas y naturales de productores locales para garantizar pureza, aroma y sabor auténtico.',
    pillar_2_title: 'Experiencia del Chef', pillar_2_desc: 'Cada receta nace del respeto por nuestras raíces culinarias fusionadas con técnicas modernas de alta cocina.',
    pillar_3_title: 'Hospitalidad Cálida', pillar_3_desc: 'Nuestro equipo cuida cada detalle, desde la preparación artesanal hasta la entrega puntual en tu mesa o evento.',
    menu_eyebrow: 'NUESTRA CARTA GOURMET', menu_main_title: 'Selección de Autor del Chef',
    frozen_eyebrow: 'ULTRACONGELADOS ARTESANALES', frozen_main_title: 'Línea Congelados dmt.gourmet',
    exc_eyebrow: 'EXCELENCIA CULINARIA', exc_title: 'Lo Que Nos Diferencia',
    exc_subtitle: 'Creando experiencias gastronómicas memorables en cada detalle.',
    exc_1_title: 'Platos Creados por Chefs', exc_1_desc: 'Cada plato es elaborado artesanalmente con recetas auténticas e ingredientes de primera selección.',
    exc_2_title: 'Ingredientes Frescos de Granja', exc_2_desc: 'Trabajamos con insumos frescos de temporada y ultracongelación rápida para conservar todos sus nutrientes.',
    exc_3_title: 'Hospitalidad Cálida', exc_3_desc: 'Atención personalizada para pedidos diarios, viandas corporativas y eventos sociales.',
    exc_quote: '"Tuvimos una noche increíble con comida deliciosa, excelente servicio y un sabor inolvidable. Definitivamente volveremos."',
    book_eyebrow: 'RESERVACIONES Y PEDIDOS ESPECIALES', book_title: 'Reserva tu pedido en solo 3 pasos',
    step_1_title: 'Arma tu selección', step_1_desc: 'Elige platos del menú, congelados o servicios y agrégalos a tu lista.',
    step_2_title: 'Elige fecha, horario y modalidad', step_2_desc: 'Indica si retiras en local o envío a domicilio, y las horas si es un servicio.',
    step_3_title: 'Confirma por WhatsApp', step_3_desc: 'Envía el detalle completo directo a nuestro equipo para coordinación inmediata.',
    hours_title: 'Horario de Atención', form_book_title: 'Completa tu Pedido y Reserva',
    form_select_item: 'AGREGAR PRODUCTO O SERVICIO A LA LISTA *', form_empty_list: 'Aún no has agregado ítems a esta reserva.',
    form_name: 'NOMBRE COMPLETO *', form_phone: 'TELÉFONO / WHATSAPP *', form_date: 'FECHA DE ENTREGA / EVENTO *',
    form_time: 'HORARIO *', form_modality: 'MODALIDAD DE ENTREGA *', form_service_hours: 'TIEMPO DE SERVICIO (HORAS)',
    form_address: 'DIRECCIÓN DE ENTREGA *', form_notes: 'NOTAS ESPECIALES O ALERGIAS (OPCIONAL)',
    form_submit_wa: 'Confirmar y Enviar por WhatsApp',
    test_eyebrow: 'AMADO POR LOS AMANTES DE LA BUENA COMIDA', test_title: 'Lo Que Dicen Nuestros Comensales',
    serv_eyebrow: 'SOLUCIONES GASTRONÓMICAS', serv_title: 'Nuestros Servicios',
    faq_title: 'Preguntas Frecuentes',
    faq_q1: '¿Cómo realizo un pedido?', faq_a1: 'Elige el plato o producto congelado y dale clic al botón "Agregar". Una vez agregado al carrito de compras, ingresa tus datos, elige envío o retiro y finaliza enviando tu pedido por WhatsApp.',
    faq_q2: '¿Ofrecen opciones vegetarianas y sin TACC?', faq_a2: 'Sí, contamos con ensaladas gourmet, arepas de maíz puro, frutas, verduras y platos adaptables. Indícalo en las notas de tu pedido para evitar contaminación cruzada.',
    faq_q3: '¿Cómo se conservan y preparan los productos congelados?', faq_a3: 'Nuestros productos se entregan ultracongelados en empaques sellados. Se conservan en freezer a -18°C hasta por 3 meses y van directo al horno, freidora de aire o sartén sin necesidad de descongelar.',
    faq_q4: '¿Cuáles son las zonas de cobertura para delivery y retiro?', faq_a4: 'Realizamos envíos a domicilio en Zona Oeste (Morón y alrededores) y CABA. También puedes retirar sin cargo en nuestras sedes de Juan Larrea 545 (Morón) y Charcas 5643 (Palermo).',
    faq_q5: '¿Organizan eventos privados o catering corporativo?', faq_a5: 'Sí, ofrecemos servicio de Chef en Casa, catering para eventos y coffee breaks corporativos contratables por hora desde nuestra sección de Servicios o Reserva Tu Pedido.',
    cta_title: 'Cada Comida Está Hecha Para Ser Recordada',
    cta_subtitle: 'Únete a nosotros para disfrutar de ingredientes frescos, recetas de autor y una experiencia inolvidable.',
    cta_btn: 'RESERVA TU PEDIDO YA.', footer_quick: 'Enlaces Rápidos', footer_about: 'Sobre Nosotros',
    footer_news_title: 'Novedades y Eventos',
    footer_news_desc: 'Suscríbete con tu número de WhatsApp para recibir información de nuevos platos, congelados y promociones.',
    footer_sub_btn: 'Suscribirme', cart_title: 'Tu Pedido Online', cart_subtitle: 'Delivery o retiro en local',
    cart_total: 'Total Estimado:', cart_send_wa: 'Enviar Pedido por WhatsApp', wa_help_tooltip: 'puedo ayudarte', chat_title: 'Consultas por WhatsApp', chat_subtitle: 'Escribe tu pregunta y la enviamos', chat_q1: 'Horarios y sedes', chat_q2: 'Congelados', chat_q3: 'Envíos y retiro', chat_q4: 'Catering', chat_send: 'Enviar', chat_topic_general: 'Consulta general', chat_topic_menu: 'Menú y platos', chat_topic_frozen: 'Congelados', chat_topic_delivery: 'Envíos y retiro', chat_topic_catering: 'Catering y eventos'
  },
  en: {
    nav_home: 'Home', nav_menu: 'Menu ▾', nav_frozen: 'Frozen ▾', nav_services: 'Services',
    nav_about: 'About Us', nav_faq: 'FAQ', nav_contact: 'Contact', nav_reserve: 'Book Your Order',
    menu_1: '1. Main Courses', menu_2: '2. Gourmet Street Food', menu_3: '3. Salads',
    menu_4: '4. Soups | Stews', menu_5: '5. Pastry & Bakery', menu_6: '6. Seafood World',
    frozen_1: '1. Fruits & Vegetables', frozen_2: '2. Snacks & Baked Goods', frozen_3: '3. Ready Meals',
    frozen_4: '4. Meats & Sausages', frozen_5: '5. Doughs & Bases',
    brand_slogan: 'CULTURE AND TRADITION ENJOYED IN EVERY BITE',
    hero_tag_1: 'FINE GASTRONOMY & TRADITION', hero_btn_menu: 'Explore Menu',
    hero_tag_2: 'EXPERIENCES & EVENTS', hero_title_2: 'Signature Catering & Private Dinners',
    hero_desc_2: 'We bring the excellence of our kitchen directly to your family and corporate celebrations.',
    hero_btn_services: 'View Services', hero_tag_3: 'ARTISAN FROZEN LINE',
    hero_title_3: 'Authentic Flavors Ready in Minutes',
    hero_desc_3: 'Flash-frozen empanadas, cheese sticks, carimañolas, and prepared dishes with no preservatives.',
    hero_btn_frozen: 'View Frozen Line',
    moments_title: 'Crafted for unforgettable culinary moments',
    moments_subtitle: 'Enjoy carefully curated menus, fresh local ingredients, and impeccable service designed for every celebration.',
    moments_btn_reserve: 'Book Order', moments_btn_online: 'Order Online',
    moments_review_text: '"+500 happy customers highlight our authentic seasoning and punctuality."',
    moments_badge_tag: 'HOUSE SPECIALTY', moments_badge_name: 'Glazed Ribs & Creole Garnish',
    about_eyebrow: '✦ CRAFTED WITH PASSION ✦', about_title: 'A dining experience beyond expectations',
    about_subtitle: 'We combine selected fresh ingredients, traditional recipes with signature technique, and elegant presentation.',
    about_locations_tag: 'OUR LOCATIONS', about_map_btn: 'View Locations',
    pillar_1_title: 'Premium Ingredients', pillar_1_desc: 'We select fresh, natural raw materials from local producers to guarantee purity, aroma, and authentic flavor.',
    pillar_2_title: 'Chef Experience', pillar_2_desc: 'Every recipe is born from respect for our culinary roots fused with modern haute cuisine techniques.',
    pillar_3_title: 'Warm Hospitality', pillar_3_desc: 'Our team takes care of every detail, from artisan preparation to punctual delivery at your table or event.',
    menu_eyebrow: 'OUR GOURMET MENU', menu_main_title: 'Chef Signature Selection',
    frozen_eyebrow: 'ARTISAN FLASH-FROZEN', frozen_main_title: 'dmt.gourmet Frozen Line',
    exc_eyebrow: 'CULINARY EXCELLENCE', exc_title: 'What Sets Us Apart',
    exc_subtitle: 'Creating memorable culinary experiences in every detail.',
    exc_1_title: 'Chef-Crafted Dishes', exc_1_desc: 'Each dish is handcrafted using authentic recipes and top-quality ingredients.',
    exc_2_title: 'Farm-Fresh Ingredients', exc_2_desc: 'We work with seasonal fresh produce and rapid freezing to preserve full nutritional value.',
    exc_3_title: 'Warm Hospitality', exc_3_desc: 'Personalized attention for daily orders, corporate meals, and social events.',
    exc_quote: '"We had an incredible night with delicious food, great service, and unforgettable flavor. We will definitely return."',
    book_eyebrow: 'RESERVATIONS & SPECIAL ORDERS', book_title: 'Book your order in just 3 steps',
    step_1_title: 'Build your selection', step_1_desc: 'Choose dishes from the menu, frozen items, or services and add them to your list.',
    step_2_title: 'Choose date, time & delivery mode', step_2_desc: 'Select store pickup or home delivery, and duration hours if booking a service.',
    step_3_title: 'Confirm via WhatsApp', step_3_desc: 'Send the full summary directly to our team for immediate coordination.',
    hours_title: 'Opening Hours', form_book_title: 'Complete Your Order & Booking',
    form_select_item: 'ADD PRODUCT OR SERVICE TO LIST *', form_empty_list: 'No items added to this reservation yet.',
    form_name: 'FULL NAME *', form_phone: 'PHONE / WHATSAPP *', form_date: 'DELIVERY / EVENT DATE *',
    form_time: 'TIME *', form_modality: 'DELIVERY MODALITY *', form_service_hours: 'SERVICE DURATION (HOURS)',
    form_address: 'DELIVERY ADDRESS *', form_notes: 'SPECIAL NOTES OR ALLERGIES (OPTIONAL)',
    form_submit_wa: 'Confirm & Send via WhatsApp',
    test_eyebrow: 'LOVED BY FOOD ENTHUSIASTS', test_title: 'What Our Guests Say',
    serv_eyebrow: 'GASTRONOMIC SOLUTIONS', serv_title: 'Our Services',
    faq_title: 'Frequently Asked Questions',
    faq_q1: 'How do I place an order?', faq_a1: 'Choose your dish or frozen item and click "Add". Once added to the shopping cart, enter your details, select delivery or pickup, and send your order via WhatsApp.',
    faq_q2: 'Do you offer vegetarian and gluten-free options?', faq_a2: 'Yes, we offer gourmet salads, pure corn arepas, fruits, vegetables, and adaptable dishes. Note it in your order to prevent cross-contamination.',
    faq_q3: 'How are frozen products stored and cooked?', faq_a3: 'Our products are delivered flash-frozen in sealed packages. Store at -18°C for up to 3 months and bake, air-fry, or pan-sear directly from frozen.',
    faq_q4: 'What are your delivery and pickup areas?', faq_a4: 'We deliver across Zona Oeste (Morón & surroundings) and CABA. Free pickup is available at Juan Larrea 545 (Morón) and Charcas 5643 (Palermo).',
    faq_q5: 'Do you organize private events or corporate catering?', faq_a5: 'Yes, we offer Private Chef, event catering, and corporate coffee breaks bookable by the hour from our Services or Book Your Order sections.',
    cta_title: 'Every Meal Is Made To Be Remembered',
    cta_subtitle: 'Join us to enjoy fresh ingredients, signature recipes, and an unforgettable experience.',
    cta_btn: 'BOOK YOUR ORDER NOW.', footer_quick: 'Quick Links', footer_about: 'About Us',
    footer_news_title: 'News & Events',
    footer_news_desc: 'Subscribe with your WhatsApp number to receive updates on new dishes, frozen items, and promotions.',
    footer_sub_btn: 'Subscribe', cart_title: 'Your Online Order', cart_subtitle: 'Delivery or store pickup',
    cart_total: 'Estimated Total:', cart_send_wa: 'Send Order via WhatsApp', wa_help_tooltip: 'puedo ayudarte', chat_title: 'WhatsApp Questions', chat_subtitle: 'Type your question and send', chat_q1: 'Hours & locations', chat_q2: 'Frozen line', chat_q3: 'Delivery & pickup', chat_q4: 'Catering', chat_send: 'Send', chat_topic_general: 'General inquiry', chat_topic_menu: 'Menu & dishes', chat_topic_frozen: 'Frozen line', chat_topic_delivery: 'Delivery & pickup', chat_topic_catering: 'Catering & events'
  }
};

let currentLang = 'es';
let cart = [];
let reservationItems = [];

function formatPrice(value) {
  const num = Number(value);
  return Number.isFinite(num) ? '$' + num.toLocaleString('es-AR') : '$0';
}

function sanitizeText(input, maxLen = 160) {
  if (typeof input !== 'string') return '';
  return input.replace(/[\u0000-\u001F\u007F<>]/g, '').trim().slice(0, maxLen);
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2600);
}

function saveCartToStorage() {
  try {
    const cleanPayload = cart
      .filter((entry) => ITEMS_MAP[entry.id] && Number.isInteger(entry.qty) && entry.qty > 0 && entry.qty <= 99)
      .map((entry) => ({ id: entry.id, qty: entry.qty }));
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cleanPayload));
  } catch (_) {}
}

function loadCartFromStorage() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry) =>
        entry &&
        typeof entry.id === 'string' &&
        Object.prototype.hasOwnProperty.call(ITEMS_MAP, entry.id) &&
        Number.isInteger(entry.qty) &&
        entry.qty >= 1 &&
        entry.qty <= 99
    );
  } catch (_) {
    return [];
  }
}

/**
 * CONSTRUCCIÓN RECURSIVA DE TARJETAS DE PRODUCTO / SERVICIO
 * Recorre recursivamente la lista de ítems de una categoría sin límites de cantidad.
 */
function createProductCardElement(item) {
  const article = document.createElement('article');
  article.className = 'product-card';

  const imgWrap = document.createElement('div');
  imgWrap.className = 'product-img-wrap';
  imgWrap.title = currentLang === 'es' ? 'Toca o pasa el cursor para ampliar' : 'Tap or hover to zoom';

  const badge = document.createElement('span');
  badge.className = 'price-badge';
  badge.textContent = item.isService
    ? `${formatPrice(item.price)}${currentLang === 'es' ? '/Persona' : '/Pers'}`
    : formatPrice(item.price);

  const img = document.createElement('img');
  img.src = item.img;
  img.alt = currentLang === 'es' ? item.name_es : item.name_en;
  img.loading = 'lazy';

  imgWrap.append(badge, img);

  const body = document.createElement('div');
  body.className = 'product-body';

  const title = document.createElement('h4');
  title.textContent = currentLang === 'es' ? item.name_es : item.name_en;

  const desc = document.createElement('p');
  desc.textContent = currentLang === 'es' ? item.desc_es : item.desc_en;

  const addBtn = document.createElement('button');
  addBtn.type = 'button';
  addBtn.className = 'btn-add-cart';
  addBtn.setAttribute('data-add-id', item.id);
  addBtn.textContent = item.isService
    ? `${currentLang === 'es' ? '+ AGREGAR' : '+ ADD'} (${formatPrice(item.price)}${currentLang === 'es' ? '/Persona' : '/Pers'})`
    : (currentLang === 'es' ? '+ AGREGAR' : '+ ADD');

  body.append(title, desc, addBtn);
  article.append(imgWrap, body);
  return article;
}

function renderCardsRecursive(items, index, fragment) {
  if (index >= items.length) return fragment;
  fragment.appendChild(createProductCardElement(items[index]));
  return renderCardsRecursive(items, index + 1, fragment);
}

/**
 * CONSTRUCCIÓN RECURSIVA DE SUBSECCIONES Y GRILLAS EN EL HTML
 * Elimina el HTML repetitivo y soporta infinitos productos/servicios por sección.
 */
function renderSubsectionsRecursive(sectionKey, categories, index, containerFragment) {
  if (index >= categories.length) return containerFragment;

  const cat = categories[index];
  const categoryItems = CATALOG_DATA.filter(
    (item) => item.section === sectionKey && item.category === cat.id
  );

  if (categoryItems.length > 0) {
    const grid = document.createElement('div');
    grid.className = 'products-grid';
    grid.setAttribute('data-category', cat.id);
    const cardsFragment = renderCardsRecursive(categoryItems, 0, document.createDocumentFragment());
    grid.appendChild(cardsFragment);

    if (cat.i18nKey) {
      const subsection = document.createElement('div');
      subsection.id = cat.id;
      subsection.className = 'catalog-subsection';

      const heading = document.createElement('h3');
      heading.className = 'subsection-title';
      heading.setAttribute('data-i18n', cat.i18nKey);
      heading.textContent = I18N[currentLang][cat.i18nKey] || '';

      subsection.append(heading, grid);
      containerFragment.appendChild(subsection);
    } else {
      grid.id = 'services-grid';
      containerFragment.appendChild(grid);
    }
  }

  return renderSubsectionsRecursive(sectionKey, categories, index + 1, containerFragment);
}

function renderCatalogSectionsRecursive(roots, index) {
  if (index >= roots.length) return;

  const root = roots[index];
  const sectionKey = root.getAttribute('data-catalog-section');
  const categories = SECTION_SCHEMA[sectionKey];

  if (Array.isArray(categories)) {
    root.replaceChildren();
    const built = renderSubsectionsRecursive(sectionKey, categories, 0, document.createDocumentFragment());
    root.appendChild(built);
  }

  renderCatalogSectionsRecursive(roots, index + 1);
}

function renderCatalogGrids() {
  const roots = Array.from(document.querySelectorAll('[data-catalog-section]'));
  renderCatalogSectionsRecursive(roots, 0);
}

function addToCart(rawId) {
  if (typeof rawId !== 'string' || !Object.prototype.hasOwnProperty.call(ITEMS_MAP, rawId)) return;
  const product = ITEMS_MAP[rawId];
  const existing = cart.find((entry) => entry.id === product.id);
  if (existing) {
    if (existing.qty >= 99) {
      showToast(currentLang === 'es' ? 'Cantidad máxima alcanzada (99).' : 'Maximum quantity reached (99).');
      return;
    }
    existing.qty += 1;
  } else {
    cart.push({ id: product.id, qty: 1 });
  }
  saveCartToStorage();
  updateCartUI();
  const productName = currentLang === 'es' ? product.name_es : product.name_en;
  showToast(currentLang === 'es' ? `✓ Agregado: ${productName}` : `✓ Added: ${productName}`);
}

function changeCartQty(rawId, delta) {
  const idx = cart.findIndex((entry) => entry.id === rawId);
  if (idx === -1) return;
  const nextQty = cart[idx].qty + delta;
  if (nextQty <= 0) cart.splice(idx, 1);
  else if (nextQty <= 99) cart[idx].qty = nextQty;
  saveCartToStorage();
  updateCartUI();
}

function updateCartUI() {
  const countEl = document.getElementById('cart-count');
  const listEl = document.getElementById('cart-items-list');
  const totalEl = document.getElementById('cart-total-amount');

  let totalItems = 0;
  let totalAmount = 0;

  cart.forEach((entry) => {
    const product = ITEMS_MAP[entry.id];
    if (!product) return;
    totalItems += entry.qty;
    totalAmount += product.price * entry.qty;
  });

  if (countEl) countEl.textContent = String(totalItems);
  if (totalEl) totalEl.textContent = formatPrice(totalAmount);
  if (!listEl) return;

  listEl.replaceChildren();

  if (cart.length === 0) {
    const emptyMsg = document.createElement('p');
    emptyMsg.style.textAlign = 'center';
    emptyMsg.style.color = '#777777';
    emptyMsg.style.marginTop = '40px';
    emptyMsg.textContent = currentLang === 'es' ? 'Tu carrito está vacío.' : 'Your cart is empty.';
    listEl.appendChild(emptyMsg);
    return;
  }

  cart.forEach((entry) => {
    const product = ITEMS_MAP[entry.id];
    if (!product) return;

    const row = document.createElement('div');
    row.className = 'cart-item';

    const img = document.createElement('img');
    img.src = product.img;
    img.alt = currentLang === 'es' ? product.name_es : product.name_en;

    const info = document.createElement('div');
    info.className = 'cart-item-info';

    const nameEl = document.createElement('h4');
    nameEl.textContent = currentLang === 'es' ? product.name_es : product.name_en;

    const subEl = document.createElement('span');
    subEl.textContent = formatPrice(product.price * entry.qty);

    info.append(nameEl, subEl);

    const controls = document.createElement('div');
    controls.className = 'qty-controls';

    const btnMinus = document.createElement('button');
    btnMinus.type = 'button';
    btnMinus.textContent = '−';
    btnMinus.addEventListener('click', () => changeCartQty(product.id, -1));

    const qtyText = document.createElement('span');
    qtyText.textContent = String(entry.qty);

    const btnPlus = document.createElement('button');
    btnPlus.type = 'button';
    btnPlus.textContent = '+';
    btnPlus.addEventListener('click', () => changeCartQty(product.id, 1));

    controls.append(btnMinus, qtyText, btnPlus);
    row.append(img, info, controls);
    listEl.appendChild(row);
  });
}

/**
 * SINCRONIZACIÓN ESTRICTA CON RESERVA DE PEDIDOS
 * Carga dinámicamente todos los productos/servicios de CATALOG_DATA filtrados por sección.
 */
function populateReservationSelect() {
  const typeEl = document.getElementById('res-category-type');
  const itemEl = document.getElementById('res-item-select');
  if (!typeEl || !itemEl) return;

  const selectedSection = typeEl.value || 'menu';
  const sectionItems = CATALOG_DATA.filter((item) => item.section === selectedSection);

  itemEl.replaceChildren();
  sectionItems.forEach((item) => {
    const option = document.createElement('option');
    option.value = item.id;
    const name = currentLang === 'es' ? item.name_es : item.name_en;
    const suffix = item.isService
      ? `${formatPrice(item.price)} ${currentLang === 'es' ? '/ Persona' : '/ Pers'}`
      : formatPrice(item.price);
    option.textContent = `${name} (${suffix})`;
    itemEl.appendChild(option);
  });
}

function renderReservationList() {
  const listEl = document.getElementById('res-selected-list');
  if (!listEl) return;

  listEl.replaceChildren();

  if (reservationItems.length === 0) {
    const li = document.createElement('li');
    li.className = 'empty-list-msg';
    li.textContent = I18N[currentLang].form_empty_list;
    listEl.appendChild(li);
    return;
  }

  reservationItems.forEach((entry, idx) => {
    const item = ITEMS_MAP[entry.id];
    if (!item) return;

    const li = document.createElement('li');
    const label = document.createElement('span');
    const strong = document.createElement('strong');
    strong.textContent = `${entry.qty}x `;

    const name = currentLang === 'es' ? item.name_es : item.name_en;
    label.append(strong, `${name} — ${formatPrice(item.price * entry.qty)}`);

    const btnRemove = document.createElement('button');
    btnRemove.type = 'button';
    btnRemove.className = 'remove-res-item';
    btnRemove.textContent = '×';
    btnRemove.setAttribute('aria-label', 'Quitar ítem');
    btnRemove.addEventListener('click', () => {
      reservationItems.splice(idx, 1);
      renderReservationList();
    });

    li.append(label, btnRemove);
    listEl.appendChild(li);
  });
}

function applyLanguage(lang) {
  currentLang = lang === 'en' ? 'en' : 'es';
  document.documentElement.lang = currentLang;

  const langToggle = document.getElementById('lang-toggle');
  if (langToggle) langToggle.textContent = currentLang === 'es' ? 'EN' : 'ES';

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (I18N[currentLang][key]) {
      el.textContent = I18N[currentLang][key];
    }
  });

  renderCatalogGrids();
  populateReservationSelect();
  renderReservationList();
  updateCartUI();
}

function openCartDrawer(open) {
  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('cart-overlay');
  if (drawer) {
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
  }
  if (overlay) overlay.classList.toggle('open', open);
}

function initApp() {
  cart = loadCartFromStorage();
  renderCatalogGrids();
  populateReservationSelect();
  renderReservationList();
  updateCartUI();

  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const dateInput = document.getElementById('res-date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;
  }

  const langToggle = document.getElementById('lang-toggle');
  if (langToggle) {
    langToggle.addEventListener('click', () => applyLanguage(currentLang === 'es' ? 'en' : 'es'));
  }

  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const open = navMenu.classList.toggle('active');
      mobileToggle.setAttribute('aria-expanded', String(open));
    });
  }

  document.querySelectorAll('.dropdown-toggle').forEach((toggle) => {
    toggle.addEventListener('click', (e) => {
      if (window.innerWidth <= 920) {
        e.preventDefault();
        toggle.parentElement.classList.toggle('open');
      }
    });
  });

  const slides = document.querySelectorAll('.carousel-slide');
  const dotsContainer = document.getElementById('carousel-dots');
  let currentSlide = 0;
  if (slides.length && dotsContainer) {
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `carousel-dot ${i === 0 ? 'active' : ''}`;
      dot.setAttribute('aria-label', `Slide ${i + 1}`);
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    });
    const dots = dotsContainer.querySelectorAll('.carousel-dot');
    function goToSlide(idx) {
      slides[currentSlide].classList.remove('active');
      dots[currentSlide].classList.remove('active');
      currentSlide = (idx + slides.length) % slides.length;
      slides[currentSlide].classList.add('active');
      dots[currentSlide].classList.add('active');
    }
    document.getElementById('prev-slide')?.addEventListener('click', () => goToSlide(currentSlide - 1));
    document.getElementById('next-slide')?.addEventListener('click', () => goToSlide(currentSlide + 1));
    setInterval(() => goToSlide(currentSlide + 1), 6000);
  }

  document.addEventListener('click', (e) => {
    const addBtn = e.target.closest('button[data-add-id]');
    if (addBtn) {
      e.preventDefault();
      addToCart(addBtn.getAttribute('data-add-id'));
      return;
    }
    const imgWrap = e.target.closest('.product-img-wrap');
    if (imgWrap) {
      imgWrap.classList.toggle('zoomed');
    }
  });

  document.getElementById('cart-open-btn')?.addEventListener('click', () => openCartDrawer(true));
  document.getElementById('cart-close-btn')?.addEventListener('click', () => openCartDrawer(false));
  document.getElementById('cart-overlay')?.addEventListener('click', () => openCartDrawer(false));

  const cartMode = document.getElementById('cart-delivery-mode');
  const cartAddr = document.getElementById('cart-customer-address');
  if (cartMode && cartAddr) {
    cartMode.addEventListener('change', () => {
      const isDel = cartMode.value === 'Delivery';
      cartAddr.style.display = isDel ? 'block' : 'none';
      cartAddr.required = isDel;
    });
  }

  document.getElementById('cart-checkout-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      showToast('Agrega al menos un producto al carrito.');
      return;
    }
    const name = sanitizeText(document.getElementById('cart-customer-name')?.value || '', 80);
    const mode = cartMode?.value === 'Delivery' ? 'Delivery' : 'Retiro en Local';
    const addr = sanitizeText(cartAddr?.value || '', 140);
    if (!name) { showToast('Ingresa tu nombre.'); return; }
    if (mode === 'Delivery' && !addr) { showToast('Completa tu dirección de entrega.'); return; }

    let total = 0;
    const lines = [];
    cart.forEach((entry) => {
      const item = ITEMS_MAP[entry.id];
      if (!item) return;
      const sub = item.price * entry.qty;
      total += sub;
      lines.push(`• ${entry.qty}x ${item.name_es} (${formatPrice(sub)})`);
    });

    const msg =
      `Hola *dmt.gourmet*, quiero realizar el siguiente pedido:\n\n` +
      `*Cliente:* ${name}\n*Modalidad:* ${mode}\n` +
      (mode === 'Delivery' ? `*Dirección:* ${addr}\n` : '') +
      `\n*Detalle:*\n${lines.join('\n')}\n\n*Total:* ${formatPrice(total)}`;

    window.open(`https://wa.me/${COMPANY_WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');

    // Vaciar el carrito y actualizar almacenamiento y vista tras enviar el pedido por WhatsApp
    cart = [];
    saveCartToStorage();
    updateCartUI();
    openCartDrawer(false);
    showToast(currentLang === 'es' ? '✓ Pedido enviado y carrito vaciado.' : '✓ Order sent and cart cleared.');
  });

  // Reservas: cambio de categoría y agregar producto/servicio
  document.getElementById('res-category-type')?.addEventListener('change', populateReservationSelect);
  document.getElementById('res-add-item-btn')?.addEventListener('click', () => {
    const id = document.getElementById('res-item-select')?.value;
    const rawQty = parseInt(document.getElementById('res-item-qty')?.value || '1', 10);
    const qty = Number.isInteger(rawQty) && rawQty > 0 ? Math.min(rawQty, 99) : 1;
    if (!id || !Object.prototype.hasOwnProperty.call(ITEMS_MAP, id)) return;

    const existing = reservationItems.find((entry) => entry.id === id);
    if (existing) {
      existing.qty = Math.min(existing.qty + qty, 99);
    } else {
      reservationItems.push({ id, qty });
    }
    renderReservationList();
  });

  const resDelType = document.getElementById('res-delivery-type');
  const resAddrGroup = document.getElementById('res-address-group');
  if (resDelType && resAddrGroup) {
    resDelType.addEventListener('change', () => {
      resAddrGroup.style.display = resDelType.value === 'Domicilio' ? 'block' : 'none';
    });
  }

  document.getElementById('reservation-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (reservationItems.length === 0) {
      showToast('Agrega al menos un producto o servicio a tu reserva.');
      return;
    }
    const name = sanitizeText(document.getElementById('res-name')?.value || '', 80);
    const phone = sanitizeText(document.getElementById('res-phone')?.value || '', 40);
    const date = sanitizeText(document.getElementById('res-date')?.value || '', 20);
    const time = sanitizeText(document.getElementById('res-time')?.value || '', 20);
    const modality = resDelType?.value === 'Domicilio' ? 'Domicilio' : 'Retiro en Local';
    const hours = sanitizeText(document.getElementById('res-service-hours')?.value || '', 10);
    const addr = sanitizeText(document.getElementById('res-address')?.value || '', 140);
    const notes = sanitizeText(document.getElementById('res-notes')?.value || '', 250);

    if (!name || !phone || !date || !time) {
      showToast('Completa los campos obligatorios de la reserva.');
      return;
    }
    if (modality === 'Domicilio' && !addr) {
      showToast('Completa la dirección de entrega.');
      return;
    }

    let total = 0;
    const itemsText = [];
    reservationItems.forEach((entry) => {
      const item = ITEMS_MAP[entry.id];
      if (!item) return;
      const sub = item.price * entry.qty;
      total += sub;
      itemsText.push(`• ${entry.qty}x ${item.name_es} (${formatPrice(sub)})`);
    });

    const msg =
      `Hola *dmt.gourmet*, quiero confirmar una *Reserva de Pedido*:\n\n` +
      `*Nombre:* ${name}\n*Teléfono:* ${phone}\n*Fecha:* ${date} | *Horario:* ${time}\n` +
      `*Modalidad:* ${modality}\n` +
      (modality === 'Domicilio' && addr ? `*Domicilio:* ${addr}\n` : '') +
      (hours ? `*Tiempo de Servicio:* ${hours} hs\n` : '') +
      `\n*Ítems Seleccionados:*\n${itemsText.join('\n')}\n*Total Estimado:* ${formatPrice(total)}\n` +
      (notes ? `*Notas:* ${notes}` : '');

    window.open(`https://wa.me/${COMPANY_WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  });

  document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const open = item.classList.toggle('active');
      btn.setAttribute('aria-expanded', String(open));
    });
  });


// ======================== CHAT DE CONSULTAS POR WHATSAPP ========================
function buildWhatsAppQuestionMessage(nameText, topicText, questionText) {
  const cleanName = sanitizeText(nameText, 80);
  const cleanTopic = sanitizeText(topicText, 80);
  const cleanQ = sanitizeText(questionText, 300);

  if (currentLang === 'es') {
    const lines = [
      'Hola *dmt.gourmet*, tengo una consulta:',
      cleanName ? `*Nombre:* ${cleanName}` : '',
      cleanTopic ? `*Motivo:* ${cleanTopic}` : '',
      `*Consulta:* ${cleanQ}`
    ].filter(Boolean);
    return lines.join('\n');
  }

  const lines = [
    'Hi *dmt.gourmet*, I have a question:',
    cleanName ? `*Name:* ${cleanName}` : '',
    cleanTopic ? `*Topic:* ${cleanTopic}` : '',
    `*Question:* ${cleanQ}`
  ].filter(Boolean);
  return lines.join('\n');
}

function sendQuestionToWhatsApp(nameText, topicText, questionText) {
  const cleanQ = sanitizeText(questionText, 300);
  if (!cleanQ) return;

  const fullMessage = buildWhatsAppQuestionMessage(nameText, topicText, cleanQ);
  const waUrl = `https://wa.me/${COMPANY_WA_NUMBER}?text=${encodeURIComponent(fullMessage)}`;
  window.open(waUrl, '_blank', 'noopener,noreferrer');
}

function appendChatMessage(text, sender, waPayload = null) {
  const container = document.getElementById('chat-messages');
  if (!container) return;

  const bubble = document.createElement('div');
  bubble.className = `chat-msg ${sender}`;
  bubble.textContent = text;

  if (sender === 'bot' && waPayload && waPayload.question) {
    const waAnchor = document.createElement('a');
    waAnchor.className = 'chat-wa-link';
    const fullMessage = buildWhatsAppQuestionMessage(
      waPayload.name || '',
      waPayload.topic || '',
      waPayload.question
    );
    waAnchor.href = `https://wa.me/${COMPANY_WA_NUMBER}?text=${encodeURIComponent(fullMessage)}`;
    waAnchor.target = '_blank';
    waAnchor.rel = 'noopener noreferrer';
    waAnchor.textContent = currentLang === 'es' ? 'Abrir en WhatsApp →' : 'Open in WhatsApp →';
    bubble.appendChild(document.createElement('br'));
    bubble.appendChild(waAnchor);
  }

  container.appendChild(bubble);
  container.scrollTop = container.scrollHeight;
}

function handleClientQuestion(rawName, rawTopic, rawQuestion) {
  const cleanName = sanitizeText(rawName, 80);
  const cleanTopic = sanitizeText(rawTopic, 80);
  const cleanQ = sanitizeText(rawQuestion, 300);
  if (!cleanQ) return;

  const summaryParts = [
    cleanName ? `${currentLang === 'es' ? 'Nombre' : 'Name'}: ${cleanName}` : '',
    cleanTopic ? `${currentLang === 'es' ? 'Motivo' : 'Topic'}: ${cleanTopic}` : '',
    cleanQ
  ].filter(Boolean);

  appendChatMessage(summaryParts.join(' | '), 'user');
  appendChatMessage(
    currentLang === 'es'
      ? 'Enviando tu consulta a nuestro WhatsApp...'
      : 'Sending your question to our WhatsApp...',
    'bot',
    { name: cleanName, topic: cleanTopic, question: cleanQ }
  );
  sendQuestionToWhatsApp(cleanName, cleanTopic, cleanQ);
}

function initChatWidget() {
  const panel = document.getElementById('chat-panel');
  const toggleBtn = document.getElementById('chat-toggle-btn');
  const closeBtn = document.getElementById('chat-close-btn');
  const form = document.getElementById('chat-input-form');
  const nameInput = document.getElementById('chat-name-input');
  const topicSelect = document.getElementById('chat-topic-select');
  const input = document.getElementById('chat-input');
  const messages = document.getElementById('chat-messages');

  if (!panel || !toggleBtn || !form || !input || !messages) return;

  if (messages.children.length === 0) {
    appendChatMessage(
      currentLang === 'es'
        ? 'Indica tu nombre, el motivo y tu pregunta para enviarla por WhatsApp.'
        : 'Enter your name, topic, and question to send it via WhatsApp.',
      'bot'
    );
  }

  function setChatOpen(open) {
    panel.classList.toggle('open', open);
    panel.setAttribute('aria-hidden', String(!open));
    toggleBtn.setAttribute('aria-expanded', String(open));
    if (open) {
      setTimeout(() => (nameInput && !nameInput.value.trim() ? nameInput.focus() : input.focus()), 120);
    }
  }

  toggleBtn.addEventListener('click', () => {
    const isOpen = panel.classList.contains('open');
    setChatOpen(!isOpen);
  });

  closeBtn?.addEventListener('click', () => setChatOpen(false));

  document.querySelectorAll('.chat-chip[data-chat-q]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const qText = chip.getAttribute('data-chat-q') || chip.textContent || '';
      const chipTopic = chip.textContent?.trim() || (topicSelect?.value || '');
      if (topicSelect && chipTopic) {
        const matchedOpt = Array.from(topicSelect.options).find(
          (opt) => opt.text.toLowerCase().includes(chipTopic.toLowerCase()) || chipTopic.toLowerCase().includes(opt.text.toLowerCase())
        );
        if (matchedOpt) {
          topicSelect.value = matchedOpt.value;
        }
      }
      setChatOpen(true);
      handleClientQuestion(nameInput?.value || '', topicSelect?.value || chipTopic, qText);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const cleanQ = sanitizeText(input.value, 300);
    if (!cleanQ) {
      showToast(currentLang === 'es' ? 'Escribe tu pregunta antes de enviar.' : 'Type your question before sending.');
      return;
    }
    const cleanName = sanitizeText(nameInput?.value || '', 80);
    const cleanTopic = sanitizeText(topicSelect?.value || '', 80);
    input.value = '';
    handleClientQuestion(cleanName, cleanTopic, cleanQ);
  });
}

  initChatWidget();

  document.getElementById('newsletter-wa-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('newsletter-wa-input');
    const wa = sanitizeText(input?.value || '', 30);
    if (!wa || wa.length < 8) {
      showToast('Ingresa un número de WhatsApp válido.');
      return;
    }
    const msg = `Hola *dmt.gourmet*, quiero suscribirme a las novedades, promociones y menús de temporada. Mi número de WhatsApp es: ${wa}`;
    if (input) input.value = '';
    window.open(`https://wa.me/${COMPANY_WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
