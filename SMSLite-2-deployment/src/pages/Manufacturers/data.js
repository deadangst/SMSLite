const products = [

{
    Manufacturer: 'Redken',
    Parent_Product_ID: -1,
    Product_ID: 1,
},

{

    Manufacturer: 'Schwarzkopf',
    Parent_Product_ID: -1,
    Product_ID: 2,
},

{
    Manufacturer: 'Wella',
    Parent_Product_ID: -1,
    Product_ID: 3, 
},

{
    Brand: 'Igora',
    Product_ID: 21,
    Parent_Product_ID: 2,
},

{
    Brand: 'Royal Absolutes',
    Product_ID: 22,
    Parent_Product_ID: 2,
},

{
    Brand: 'Vibrance Line',
    Product_ID: 23,
    Parent_Product_ID: 2,
},

{
    Brand: 'Blondme Toners',
    Product_ID: 24,
    Parent_Product_ID: 2,
},

{
    Brand: 'Developers',
    Product_ID: 25,
    Parent_Product_ID: 2,
},

{
    Brand: 'Redken Shades',
    Product_ID: 11,
    Parent_Product_ID: 1,
},

{
    Brand: 'Koleston Perfect Me+',
    Product_ID: 31,
    Parent_Product_ID: 3,
},

{
    Brand: '',
    Color_Code: '1B',
    Container_Cost: '' ,
    Container_Size: '' ,
    UPC: 743877066570,
    Parent_Product_ID: 11,
    PDS: 'Demi',
    Product_ID: 743877066570,

},
{
    Brand: '',
    Color_Code: '3A',
    Container_Cost: '' ,
    Container_Size: '' ,
    UPC: 743877066549,
    Parent_Product_ID: 11,
    PDS: 'Demi',
    Product_ID: 743877066549,
},
{
    Brand: '',
    Color_Code: '3G',
    Container_Cost: '' ,
    Container_Size: '' ,
    UPC: 743877066518,
    Parent_Product_ID: 11,
    PDS: 'Demi',
    Product_ID: 743877066518,
},
{
    Brand: '',
    Color_Code: '3N',
    Container_Cost: '' ,
    Container_Size: '' ,
    UPC: 743877066563,
    Parent_Product_ID: 11,
    PDS: 'Demi',
    Product_ID:  743877066563,
},
{
    Brand: '',
    Color_Code: '3NB',
    Container_Cost: '' ,
    Container_Size: '' ,
    UPC: 743877066839,
    Parent_Product_ID: 11,
    PDS: 'Demi',
    Product_ID: 743877066839,
},
{
    Brand: '',
    Color_Code: '3R',
    Container_Cost: '' ,
    Container_Size: '' ,
    UPC: 743877066501,
    Parent_Product_ID: 11,
    PDS: 'Demi',
    Product_ID: 743877066501,
},
{
    Brand: '',
    Color_Code: '3RB',
    Container_Cost: '' ,
    Container_Size: '' ,
    UPC: 743877066754,
    Parent_Product_ID: 11,
    PDS: 'Demi',
    Product_ID: 743877066754,
},
{   
    Type: 'Color',
    Category: '',
    Brand: '',
    Color_Code: '0-11',
    Container_Cost: '' ,
    Container_Size: '' ,
    UPC: 7702045539202,
    PDS: 'Permanent',
    Parent_Product_ID: 21,
    Product_ID: 7702045539202,
},
{   
    Type: 'Color',
    Category: '',
    Brand: '',
    Color_Code: '0-22',
    Container_Cost: '' ,
    Container_Size: '' ,
    UPC: 7702045539196,
    PDS: 'Permanent',
    Parent_Product_ID: 21,
    Product_ID: 7702045539196,
},
{   
    Type: 'Color',
    Category: '',
    Brand: '',
    Color_Code: '0-33',
    Container_Cost: '' ,
Container_Size: '' ,

UPC: 7702045539189,
    PDS: 'Permanent',
    Parent_Product_ID: 21,
    Product_ID: 7702045539189,
},
{   
    Type: 'Color',
    Category: '',
    Brand: '',
    Color_Code: '0-55',
    Container_Cost: '' ,
Container_Size: '' ,

UPC: 7702045539172,
    PDS: 'Permanent',
    Parent_Product_ID: 21,
    Product_ID:  7702045539172,
},
{   
    Type: 'Color',
    Category: '',
    Brand: '',
    Color_Code: '0-77',
    Container_Cost: '' ,
Container_Size: '' ,

UPC: 7702045539165,
    PDS: 'Permanent',
    Parent_Product_ID: 21,
    Product_ID: 7702045539165, 
},
{   
    Brand: '',
    Color_Code: '4-90',
    Container_Cost: '' ,
Container_Size: '' ,

UPC: 7702045538311,
    PDS: 'Permanent',
    Parent_Product_ID: 22,
    Product_ID: 7702045538311, 
},

{   
    Brand: '',
    Color_Code: '4-60',
    Container_Cost: '' ,
Container_Size: '' ,

UPC: 7702045548891,
    PDS: 'Permanent',
    Parent_Product_ID: 22,
    Product_ID: 7702045548891, 
},
{   
    Brand: '',
    Color_Code: '4-60',
    Container_Cost: '' ,
Container_Size: '' ,

UPC: 7702045548891,
    PDS: 'Permanent',
    Parent_Product_ID: 22,
    Product_ID: 7702045548891, 
},

{
    Color_Code: '0-00',
    Container_Cost: '' ,
Container_Size: '' ,

UPC: 7702045560145,
    PDS: 'Demi',
    Parent_Product_ID: 23,
    Product_ID: 7702045560145,
},
{
    Type: 'Blonder',
    Category: 'Blond Toner',
    Color_Code: 'T-ICE',
    Container_Cost: '' ,
Container_Size: '' ,

UPC: 4045787563160,
    PDS: 'Demi',
    Parent_Product_ID: 24,
    Product_ID: 4045787563160,
},

{
    Type: 'Blonder',
    Category: 'Blond Toner',
    Color_Code: 'T-SAND',
    Container_Cost: '' ,
Container_Size: '' ,

UPC: 4045787368024,
    PDS: 'Demi',
    Parent_Product_ID: 24,
    Product_ID: 4045787368024,
},

{
    Type: 'Developer',
    Category: 'Royal',
    Color_Code: '3% 10 VOL',
    Container_Cost: '' ,
Container_Size: '' ,

UPC: 4045787183078,
    PDS: 'Permanent',
    Parent_Product_ID: 22,
    Product_ID: 4045787183078,
},

{
    Type: 'Developer',
    Category: 'Royal',
    Color_Code: '6% 20 VOL',
    Container_Cost: '' ,
Container_Size: '' ,

UPC: 4045787183085,
    PDS: 'Permanent',
    Parent_Product_ID: 22,
    Product_ID: 4045787183085,
},

{
    Type: 'Developer',
    Category: 'Royal',
    Color_Code: '9% 30 VOL',
    Container_Cost: '' ,
Container_Size: '' ,

UPC: 4045787183092,
    PDS: 'Permanent',
    Parent_Product_ID: 22,
    Product_ID: 4045787183092,
},

{
    Type: 'Developer',
    Category: 'Royal',
    Color_Code: '12% 40 VOL',
    Container_Cost: '' ,
Container_Size: '' ,

UPC: 4045787183108,
    PDS: 'Permanent',
    Parent_Product_ID: 22,
    Product_ID: 4045787183108,
},

{
    Type: 'Developer',
    Category: 'Essensity',
    Color_Code: '8.5% 28 VOL',
    Container_Cost: '' ,
Container_Size: '' ,

UPC: 4045787598599,
    PDS: 'Permanent',
    Parent_Product_ID: 25,
    Product_ID: 4045787598599,
},

{
    Type: 'Developer',
    Category: 'Blondme',
    Color_Code: '2%- 7 VOL',
    Container_Cost: '' ,
Container_Size: '' ,

UPC: 4045787337515,
    PDS: 'Permanent',
    Parent_Product_ID: 24,
    Product_ID: 4045787337515,
},

{
    Type: 'Developer',
    Category: 'Blondme',
    Color_Code: '6%- 20 VOL',
    Container_Cost: '' ,
Container_Size: '' ,

UPC: 4045787367492,
    PDS: 'Permanent',
    Parent_Product_ID: 24,
    Product_ID: 4045787367492,
},

{
    Type: 'Developer',
    Category: 'Blondme',
    Color_Code: '9%-30 VOL',
    Container_Cost: '' ,
Container_Size: '' ,

UPC: 4045787367454,
    PDS: 'Permanent',
    Parent_Product_ID: 24,
    Product_ID: 4045787367454,
},

{
    Type: 'Developer',
    Category: 'Blondme',
    Color_Code: '12%-40 VOL',
    Container_Cost: '' ,
Container_Size: '' ,

UPC: 4045787367393,
    PDS: 'Permanent',
    Parent_Product_ID: 24,
    Product_ID: 4045787367393,
},

{
    Type: 'Developer',
    Category: 'Essensity',
    Color_Code: '5.5% 18 VOL',
    Container_Cost: '' ,
Container_Size: '' ,

UPC: 4045787598476,
    PDS: 'Permanent',
    Parent_Product_ID: 25,
    Product_ID: 4045787598476,
},

{
    Type: 'Developer',
    Category: 'Essensity',
    Color_Code: '11.5% 38 VOL',
    Container_Cost: '' ,
Container_Size: '' ,

UPC: 845940012016,
    PDS: 'Permanent',
    Parent_Product_ID: 25,
    Product_ID: 845940012016,
},

{
    Type: 'Developer',
    Category: 'Vibrant',
    Color_Code: '1.9% 13 VOL',
    Container_Cost: '' ,
Container_Size: '' ,

UPC: 4045787423402,
    PDS: 'Demi',
    Parent_Product_ID: 23,
    Product_ID: 4045787423402,
},

{
    Type: 'Developer',
    Category: 'Vibrant',
    Color_Code: '4% 13 VOL',
    Container_Cost: '' ,
Container_Size: '' ,

UPC: 4045787423341,
    PDS: 'Demi',
    Parent_Product_ID: 23,
    Product_ID: 4045787423341,
},

{
    Type: 'Developer',
    Category: 'Vibrant',
    Color_Code: '1.9% 6 (GEL)',
    Container_Cost: '' ,
Container_Size: '' ,

UPC: 4045787423426,
    PDS: 'Demi',
    Parent_Product_ID: 23,
    Product_ID: 4045787423426,
},

{
    Type: 'Developer',
    Category: 'Vibrant',
    Color_Code: 'CLEAR  0-00',
    Container_Cost: '' ,
Container_Size: '' ,

UPC: 4045787425246,
    PDS: 'Demi',
    Parent_Product_ID: 23,
    Product_ID: 4045787425246,
},

{
    Type: 'Color',
    Category: 'Special Mix',
    Color_Code: '0/00',
    Container_Cost: '' ,
Container_Size: '' ,

UPC: 3614226017284,
    PDS: 'Permanent',
    Parent_Product_ID: 31,
    Product_ID: 3614226017284,
},

{
    Type: 'Color',
    Category: 'Special Mix',
    Color_Code: '0/11',
    Container_Cost: '' ,
Container_Size: '' ,

UPC: 3614226017291,
    PDS: 'Permanent',
    Parent_Product_ID: 31,
    Product_ID: 3614226017291,
},
{
    Type: 'Color',
    Category: 'Special Mix',
    Color_Code: '0/28',
    Container_Cost: '' ,
Container_Size: '' ,

UPC: 3614226017307,
    PDS: 'Permanent',
    Parent_Product_ID: 31,
    Product_ID: 3614226017307,
},
{
    Type: 'Color',
    Category: 'Pure Naturals',
    Color_Code: '2/0',
    Container_Cost: '' ,
Container_Size: '' ,

UPC: 3614226017369,
    PDS: 'Permanent',
    Parent_Product_ID: 31,
    Product_ID: 3614226017369,
},
{
    Type: 'Color',
    Category: 'Pure Naturals',
    Color_Code: '3/0',
    Container_Cost: '' ,
Container_Size: '' ,

UPC: 3614228811644,
    PDS: 'Permanent',
    Parent_Product_ID: 31,
    Product_ID: 3614228811644,
},

{
    Type: 'Color',
    Category: 'Rich Naturals',
    Color_Code: '2/8',
    Container_Cost: '' ,
Container_Size: '' ,

UPC: 3614226017376,
    PDS: 'Permanent',
    Parent_Product_ID: 31,
    Product_ID: 3614226017376,
},

{
    Type: 'Color',
    Category: 'Rich Naturals',
    Color_Code: '4/3',
    Container_Cost: '' ,
Container_Size: '' ,

UPC: 3614226017413,
    PDS: 'Permanent',
    Parent_Product_ID: 31,
    Product_ID: 3614226017413,
},
{
    Type: 'Color',
    Category: 'Deep Browns',
    Color_Code: '4/71',
    Container_Cost: '' ,
Container_Size: '' ,

UPC: 3614228811484,
    PDS: 'Permanent',
    Parent_Product_ID: 31,
    Product_ID: 3614228811484,
},
{
    Type: 'Color',
    Category: 'Deep Browns',
    Color_Code: '4/75',
    Container_Cost: '' ,
Container_Size: '' ,

UPC: 3614226017444,
    PDS: 'Permanent',
    Parent_Product_ID: 31,
    Product_ID: 3614226017444,
},
{
    Type: 'Color',
    Category: 'Deep Browns',
    Color_Code: '4/77',
    Container_Cost: '' ,
Container_Size: '' ,

UPC: 3614226017451,
    PDS: 'Permanent',
    Parent_Product_ID: 31,
    Product_ID: 3614226017451,
},
{
    Type: 'Color',
    Category: 'Pure Naturals',
    Color_Code: '5/0',
    Container_Cost: '' ,
Container_Size: '' ,

UPC: 3614228811682,
    PDS: 'Permanent',
    Parent_Product_ID: 31,
    Product_ID: 3614228811682,
},
{
    Type: 'Color',
    Category: 'Rich Naturals',
    Color_Code: '5/1',
    Container_Cost: '' ,
Container_Size: '' ,

UPC: 3614226017482,
    PDS: 'Permanent',
    Parent_Product_ID: 31,
    Product_ID: 3614226017482,
},
{
    Type: 'Color',
    Category: 'Rich Naturals',
    Color_Code: '5/1',
    Container_Cost: '' ,
Container_Size: '' ,

UPC: 3614226017482,
    PDS: 'Permanent',
    Parent_Product_ID: 31,
    Product_ID: 3614226017482,
},
]

const brands = [
    {
        Brand: 'REDKEN SHADES',
        Product_ID: 1,
        rootValue: -1,
    },    
    
    {
        Brand: 'SCH IGORA',
        Product_ID: 2,
        rootValue: -1,
    },

]

export default{
    getProducts(){
        return products;
    },

    getBrands(){
        return brands;
    },

};