/* Client-editable details. Set WhatsApp to international digits without a plus,
   e.g. 60 followed by the Malaysian mobile number without leading zero.
   Rates and inclusions are market-referenced concepts, not confirmed offers. */
window.SHOP_CONFIG = {
  name: 'Happy Paws Pet Shop',
  whatsapp: '',
  address: 'Cheras, Kuala Lumpur, Malaysia',
  mapsQuery: 'Cheras, Kuala Lumpur, Malaysia',
  mapZoom: 14,
  openingHours: '',
  services: [
    {id:'basic-grooming',title:'Basic Grooming',category:'Bath & Care',price:'50',unit:'/ session',image:'assets/service-groom.webp',highlight:'Bath, blow-dry & tidy up',description:'A refreshing grooming session to help your pet feel clean and comfortable.',includes:['Bath & blow-dry','Brush-out','Nail trimming','Ear cleaning'],note:'Starting rate for a small dog or short-haired adult cat. Coat length, size and condition may affect the final quote.'},
    {id:'full-grooming',title:'Full Grooming',category:'Bath & Styling',price:'100',unit:'/ session',image:'assets/gallery-poodle.webp',highlight:'Complete groom & styled haircut',description:'A complete grooming session with a personalised trim or style suited to your pet’s coat.',includes:['Basic grooming','Coat trim or haircut','Face and paw tidy-up','Styling and finishing'],note:'Starting rate for a small dog. Cat styling and longer coats may start at higher rates; confirm the final quote.'},
    {id:'hotel',title:'Pet Hotel',category:'Overnight Care',price:'30',unit:'/ night',image:'assets/service-hotel.webp',highlight:'Cosy stays while you are away',description:'An overnight stay for your furkid when you need to travel or be away from home.',includes:['Individual stay arrangements','Feeding according to agreed routine','Fresh water and daily cleaning','Care requirements discussed before booking'],note:'Cat boarding from RM30/night; dog boarding from RM60/night. Room type, festive dates and pet requirements affect pricing.'},
    {id:'daycare',title:'Pet Daycare',category:'Daytime Care',price:'40',unit:'/ day',image:'assets/service-daycare.webp',highlight:'Daytime companionship & play',description:'A convenient daytime care option for busy workdays or errands.',includes:['Daytime supervision','Activities suited to your pet','Rest time and water','Discuss feeding and pickup times'],note:'Small-dog starting rate for a day session. Suitability and availability must be confirmed.'},
    {id:'paw-care',title:'Nail & Paw Care',category:'Grooming Add-on',price:'15',unit:'/ session',image:'assets/service-nails.webp',highlight:'Neat nails & comfortable paws',description:'A quick tidy-up for paws and nails between grooming visits.',includes:['Nail trimming','Paw condition check','Optional paw-pad tidy','Ask about additional grooming care'],note:'Starting rate for basic nail trimming. Extra services may incur additional charges.'},
    {id:'pet-taxi',title:'Pet Taxi',category:'Transport',price:'50',unit:'/ trip',image:'assets/service-taxi.webp',highlight:'Convenient pickup & drop-off',description:'A transport option for grooming or boarding appointments when you need a helping hand.',includes:['Pickup or drop-off arrangement','Pet and carrier requirements discussed','Distance-based quote','Confirm date and timing in advance'],note:'Starting rate for a short local trip. Distance, tolls, waiting and additional pets may change pricing.'}
  ]
};
