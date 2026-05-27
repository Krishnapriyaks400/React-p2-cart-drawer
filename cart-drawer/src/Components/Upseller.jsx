import { useState ,useEffect} from 'react'
import UpsellerCard from './UpsellerCard'
import './CartDrawer.css'

export default function Upseller({fetchCart}) {
  const [products,setProducts] = useState([])
  const collectionHandle = 'automated-collection';
//   const products = [
//     {
//         "id": 8566467592327,
//         "title": "The Collection Snowboard: Liquid",
//         "handle": "the-collection-snowboard-liquid",
//         "body_html": null,
//         "published_at": "2026-05-08T11:04:04+05:30",
//         "created_at": "2026-05-08T11:01:03+05:30",
//         "updated_at": "2026-05-22T17:22:54+05:30",
//         "vendor": "Hydrogen Vendor",
//         "product_type": "snowboard",
//         "tags": [
//             "Accessory",
//             "Sport",
//             "Winter"
//         ],
//         "variants": [
//             {
//                 "id": 44575150080135,
//                 "title": "Default Title",
//                 "option1": "Default Title",
//                 "option2": null,
//                 "option3": null,
//                 "sku": null,
//                 "requires_shipping": true,
//                 "taxable": true,
//                 "featured_image": null,
//                 "available": true,
//                 "price": "749.95",
//                 "grams": 0,
//                 "compare_at_price": null,
//                 "position": 1,
//                 "product_id": 8566467592327,
//                 "created_at": "2026-05-08T11:01:04+05:30",
//                 "updated_at": "2026-05-22T17:22:54+05:30"
//             }
//         ],
//         "images": [
//             {
//                 "id": 43614919360647,
//                 "created_at": "2026-05-08T11:01:04+05:30",
//                 "position": 1,
//                 "updated_at": "2026-05-08T11:01:06+05:30",
//                 "product_id": 8566467592327,
//                 "variant_ids": [],
//                 "src": "https://cdn.shopify.com/s/files/1/0738/8230/4647/files/Main_b13ad453-477c-4ed1-9b43-81f3345adfd6.jpg?v=1778218266",
//                 "width": 1600,
//                 "height": 1600
//             }
//         ],
//         "options": [
//             {
//                 "name": "Title",
//                 "position": 1,
//                 "values": [
//                     "Default Title"
//                 ]
//             }
//         ]
//     },
//     {
//         "id": 8566467297415,
//         "title": "The Complete Snowboard",
//         "handle": "the-complete-snowboard",
//         "body_html": "This <b>PREMIUM</b> <i>snowboard</i> is so <b>SUPER</b><i>DUPER</i> awesome!",
//         "published_at": "2026-05-08T11:01:02+05:30",
//         "created_at": "2026-05-08T11:01:01+05:30",
//         "updated_at": "2026-05-22T17:22:54+05:30",
//         "vendor": "Snowboard Vendor",
//         "product_type": "snowboard",
//         "tags": [
//             "Premium",
//             "Snow",
//             "Snowboard",
//             "Sport",
//             "Winter"
//         ],
//         "variants": [
//             {
//                 "id": 44575149457543,
//                 "title": "Ice",
//                 "option1": "Ice",
//                 "option2": null,
//                 "option3": null,
//                 "sku": null,
//                 "requires_shipping": true,
//                 "taxable": true,
//                 "featured_image": null,
//                 "available": true,
//                 "price": "699.95",
//                 "grams": 4536,
//                 "compare_at_price": null,
//                 "position": 1,
//                 "product_id": 8566467297415,
//                 "created_at": "2026-05-08T11:01:02+05:30",
//                 "updated_at": "2026-05-22T17:22:54+05:30"
//             },
//             {
//                 "id": 44575149490311,
//                 "title": "Dawn",
//                 "option1": "Dawn",
//                 "option2": null,
//                 "option3": null,
//                 "sku": null,
//                 "requires_shipping": true,
//                 "taxable": true,
//                 "featured_image": null,
//                 "available": true,
//                 "price": "699.95",
//                 "grams": 4536,
//                 "compare_at_price": null,
//                 "position": 2,
//                 "product_id": 8566467297415,
//                 "created_at": "2026-05-08T11:01:02+05:30",
//                 "updated_at": "2026-05-22T17:22:54+05:30"
//             },
//             {
//                 "id": 44575149523079,
//                 "title": "Powder",
//                 "option1": "Powder",
//                 "option2": null,
//                 "option3": null,
//                 "sku": null,
//                 "requires_shipping": true,
//                 "taxable": true,
//                 "featured_image": null,
//                 "available": true,
//                 "price": "699.95",
//                 "grams": 4536,
//                 "compare_at_price": null,
//                 "position": 3,
//                 "product_id": 8566467297415,
//                 "created_at": "2026-05-08T11:01:02+05:30",
//                 "updated_at": "2026-05-22T17:22:54+05:30"
//             },
//             {
//                 "id": 44575149555847,
//                 "title": "Electric",
//                 "option1": "Electric",
//                 "option2": null,
//                 "option3": null,
//                 "sku": null,
//                 "requires_shipping": true,
//                 "taxable": true,
//                 "featured_image": null,
//                 "available": true,
//                 "price": "699.95",
//                 "grams": 4536,
//                 "compare_at_price": null,
//                 "position": 4,
//                 "product_id": 8566467297415,
//                 "created_at": "2026-05-08T11:01:02+05:30",
//                 "updated_at": "2026-05-22T17:22:54+05:30"
//             },
//             {
//                 "id": 44575149588615,
//                 "title": "Sunset",
//                 "option1": "Sunset",
//                 "option2": null,
//                 "option3": null,
//                 "sku": null,
//                 "requires_shipping": true,
//                 "taxable": true,
//                 "featured_image": null,
//                 "available": true,
//                 "price": "699.95",
//                 "grams": 4536,
//                 "compare_at_price": null,
//                 "position": 5,
//                 "product_id": 8566467297415,
//                 "created_at": "2026-05-08T11:01:02+05:30",
//                 "updated_at": "2026-05-22T17:22:54+05:30"
//             }
//         ],
//         "images": [
//             {
//                 "id": 43614911398023,
//                 "created_at": "2026-05-08T11:01:01+05:30",
//                 "position": 1,
//                 "updated_at": "2026-05-08T11:01:03+05:30",
//                 "product_id": 8566467297415,
//                 "variant_ids": [],
//                 "src": "https://cdn.shopify.com/s/files/1/0738/8230/4647/files/Main_589fc064-24a2-4236-9eaf-13b2bd35d21d.jpg?v=1778218263",
//                 "width": 1600,
//                 "height": 1600
//             }
//         ],
//         "options": [
//             {
//                 "name": "Color",
//                 "position": 1,
//                 "values": [
//                     "Ice",
//                     "Dawn",
//                     "Powder",
//                     "Electric",
//                     "Sunset"
//                 ]
//             }
//         ]
//     },
//     {
//         "id": 8566467494023,
//         "title": "The Multi-managed Snowboard",
//         "handle": "the-multi-managed-snowboard",
//         "body_html": null,
//         "published_at": "2026-05-08T11:01:03+05:30",
//         "created_at": "2026-05-08T11:01:02+05:30",
//         "updated_at": "2026-05-22T17:22:54+05:30",
//         "vendor": "Multi-managed Vendor",
//         "product_type": "snowboard",
//         "tags": [
//             "Premium",
//             "Snow",
//             "Snowboard",
//             "Sport",
//             "Winter"
//         ],
//         "variants": [
//             {
//                 "id": 44575149949063,
//                 "title": "Default Title",
//                 "option1": "Default Title",
//                 "option2": null,
//                 "option3": null,
//                 "sku": "sku-managed-1",
//                 "requires_shipping": true,
//                 "taxable": true,
//                 "featured_image": null,
//                 "available": true,
//                 "price": "629.95",
//                 "grams": 0,
//                 "compare_at_price": null,
//                 "position": 1,
//                 "product_id": 8566467494023,
//                 "created_at": "2026-05-08T11:01:03+05:30",
//                 "updated_at": "2026-05-22T17:22:54+05:30"
//             }
//         ],
//         "images": [
//             {
//                 "id": 43614914150535,
//                 "created_at": "2026-05-08T11:01:02+05:30",
//                 "position": 1,
//                 "updated_at": "2026-05-08T11:01:04+05:30",
//                 "product_id": 8566467494023,
//                 "variant_ids": [],
//                 "src": "https://cdn.shopify.com/s/files/1/0738/8230/4647/files/Main_9129b69a-0c7b-4f66-b6cf-c4222f18028a.jpg?v=1778218264",
//                 "width": 1600,
//                 "height": 1600
//             }
//         ],
//         "options": [
//             {
//                 "name": "Title",
//                 "position": 1,
//                 "values": [
//                     "Default Title"
//                 ]
//             }
//         ]
//     },
//     {
//         "id": 8566467461255,
//         "title": "The Multi-location Snowboard",
//         "handle": "the-multi-location-snowboard",
//         "body_html": null,
//         "published_at": "2026-05-08T11:01:03+05:30",
//         "created_at": "2026-05-08T11:01:02+05:30",
//         "updated_at": "2026-05-22T17:22:54+05:30",
//         "vendor": "learning-store",
//         "product_type": "snowboard",
//         "tags": [
//             "Premium",
//             "Snow",
//             "Snowboard",
//             "Sport",
//             "Winter"
//         ],
//         "variants": [
//             {
//                 "id": 44575149916295,
//                 "title": "Default Title",
//                 "option1": "Default Title",
//                 "option2": null,
//                 "option3": null,
//                 "sku": null,
//                 "requires_shipping": true,
//                 "taxable": true,
//                 "featured_image": null,
//                 "available": true,
//                 "price": "729.95",
//                 "grams": 0,
//                 "compare_at_price": null,
//                 "position": 1,
//                 "product_id": 8566467461255,
//                 "created_at": "2026-05-08T11:01:02+05:30",
//                 "updated_at": "2026-05-22T17:22:54+05:30"
//             }
//         ],
//         "images": [
//             {
//                 "id": 43614912872583,
//                 "created_at": "2026-05-08T11:01:02+05:30",
//                 "position": 1,
//                 "updated_at": "2026-05-08T11:01:04+05:30",
//                 "product_id": 8566467461255,
//                 "variant_ids": [],
//                 "src": "https://cdn.shopify.com/s/files/1/0738/8230/4647/files/Main_0a4e9096-021a-4c1e-8750-24b233166a12.jpg?v=1778218264",
//                 "width": 1600,
//                 "height": 1600
//             }
//         ],
//         "options": [
//             {
//                 "name": "Title",
//                 "position": 1,
//                 "values": [
//                     "Default Title"
//                 ]
//             }
//         ]
//     },
//     {
//         "id": 8566467428487,
//         "title": "The Collection Snowboard: Hydrogen",
//         "handle": "the-collection-snowboard-hydrogen",
//         "body_html": null,
//         "published_at": "2026-05-08T11:01:05+05:30",
//         "created_at": "2026-05-08T11:01:01+05:30",
//         "updated_at": "2026-05-22T17:22:54+05:30",
//         "vendor": "Hydrogen Vendor",
//         "product_type": "snowboard",
//         "tags": [
//             "Accessory",
//             "Sport",
//             "Winter"
//         ],
//         "variants": [
//             {
//                 "id": 44575149424775,
//                 "title": "Default Title",
//                 "option1": "Default Title",
//                 "option2": null,
//                 "option3": null,
//                 "sku": null,
//                 "requires_shipping": true,
//                 "taxable": true,
//                 "featured_image": null,
//                 "available": true,
//                 "price": "600.00",
//                 "grams": 0,
//                 "compare_at_price": null,
//                 "position": 1,
//                 "product_id": 8566467428487,
//                 "created_at": "2026-05-08T11:01:02+05:30",
//                 "updated_at": "2026-05-22T17:22:54+05:30"
//             }
//         ],
//         "images": [
//             {
//                 "id": 43614911529095,
//                 "created_at": "2026-05-08T11:01:01+05:30",
//                 "position": 1,
//                 "updated_at": "2026-05-08T11:01:03+05:30",
//                 "product_id": 8566467428487,
//                 "variant_ids": [],
//                 "src": "https://cdn.shopify.com/s/files/1/0738/8230/4647/files/Main_0a40b01b-5021-48c1-80d1-aa8ab4876d3d.jpg?v=1778218263",
//                 "width": 1600,
//                 "height": 1600
//             }
//         ],
//         "options": [
//             {
//                 "name": "Title",
//                 "position": 1,
//                 "values": [
//                     "Default Title"
//                 ]
//             }
//         ]
//     },
//     {
//         "id": 8566467362951,
//         "title": "The Compare at Price Snowboard",
//         "handle": "the-compare-at-price-snowboard",
//         "body_html": null,
//         "published_at": "2026-05-08T11:01:02+05:30",
//         "created_at": "2026-05-08T11:01:01+05:30",
//         "updated_at": "2026-05-22T17:22:54+05:30",
//         "vendor": "learning-store",
//         "product_type": "snowboard",
//         "tags": [
//             "Accessory",
//             "Sport",
//             "Winter"
//         ],
//         "variants": [
//             {
//                 "id": 44575149162631,
//                 "title": "Default Title",
//                 "option1": "Default Title",
//                 "option2": null,
//                 "option3": null,
//                 "sku": null,
//                 "requires_shipping": true,
//                 "taxable": true,
//                 "featured_image": null,
//                 "available": true,
//                 "price": "785.95",
//                 "grams": 0,
//                 "compare_at_price": "885.95",
//                 "position": 1,
//                 "product_id": 8566467362951,
//                 "created_at": "2026-05-08T11:01:02+05:30",
//                 "updated_at": "2026-05-22T17:22:54+05:30"
//             }
//         ],
//         "images": [
//             {
//                 "id": 43614911430791,
//                 "created_at": "2026-05-08T11:01:01+05:30",
//                 "position": 1,
//                 "updated_at": "2026-05-08T11:01:04+05:30",
//                 "product_id": 8566467362951,
//                 "variant_ids": [],
//                 "src": "https://cdn.shopify.com/s/files/1/0738/8230/4647/files/snowboard_sky.png?v=1778218264",
//                 "width": 3097,
//                 "height": 3908
//             }
//         ],
//         "options": [
//             {
//                 "name": "Title",
//                 "position": 1,
//                 "values": [
//                     "Default Title"
//                 ]
//             }
//         ]
//     }
// ]

  useEffect(() => {
  fetch(`/collections/${collectionHandle}/products.json?limit=10`)
    .then(res => res.json())
    .then(data => {
      setProducts(data.products || []);
      
    })
    .catch(err => console.error(err));
}, [collectionHandle]);

  return (
    <div>
        <h2>Upseller</h2>
        <ul className="upsellList">
          {products &&
            products.map((pdt)=>{
                return(
                  <UpsellerCard key={pdt.id} pdt={pdt} fetchCart={fetchCart}/>
                )
            })}
        </ul>
    </div>
  )
}

