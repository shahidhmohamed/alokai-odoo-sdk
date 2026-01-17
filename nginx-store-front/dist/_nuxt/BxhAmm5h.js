import{U as c,q as z,_ as p,L as F,D as T,j as w,g as x,p as N}from"./BcLZJNTr.js";import{g as f,z as V,A as d,c as g,o as l,y as D,n as A,j as a,q as m,w as i,a as o,v as G,F as L,r as C,k as j,b as n,d as y,t as k}from"./bWPs-Wmj.js";import{m as I,v as $,u as U,A as R}from"./CLxD88qQ.js";const E=f({__name:"SfCounter",props:{size:{type:String,default:c.base},pill:{type:Boolean,default:!1}},setup(e){const u=e,{size:t,pill:r}=V(u),v=d(()=>{switch(t?.value){case c["3xs"]:return["text-3xs",{"px-1":r.value}];case c["2xs"]:return["text-2xs",{"px-1.5":r.value}];case c.xs:return["text-xs",{"px-2":r.value}];case c.sm:return["text-sm",{"px-2.5":r.value}];case c.lg:return["text-lg",{"px-3.5":r.value}];default:return["text-base",{"px-3":r.value}]}});return(s,S)=>(l(),g("span",{class:A(["inline-flex items-center before:content-['('] after:content-[')'] text-neutral-500",[v.value,{"rounded-full py-0.5 font-medium ring-1 ring-neutral-200 ring-inset before:content-none after:content-none":a(r)}]]),"data-testid":"counter"},[D(s.$slots,"default")],2))}}),H=f({__name:"SfIconStar",props:{size:{type:String,default:z.base}},setup(e){return(u,t)=>(l(),m(a(I),{size:e.size,viewBox:"0 0 24 24","data-testid":"star"},{default:i(()=>t[0]||(t[0]=[o("path",{d:"m8.85 17.825 3.15-1.9 3.15 1.925-.825-3.6 2.775-2.4-3.65-.325-1.45-3.4-1.45 3.375-3.65.325 2.775 2.425zm3.15.45-4.15 2.5a.9.9 0 0 1-.575.15.97.97 0 0 1-.525-.2 1.2 1.2 0 0 1-.35-.437.88.88 0 0 1-.05-.588l1.1-4.725L3.775 11.8a.96.96 0 0 1-.312-.513 1 1 0 0 1 .037-.562 1.1 1.1 0 0 1 .3-.45q.2-.176.55-.225l4.85-.425 1.875-4.45q.125-.3.388-.45t.537-.15.538.15q.262.15.387.45l1.875 4.45 4.85.425q.35.05.55.225t.3.45.038.562a.96.96 0 0 1-.313.513l-3.675 3.175 1.1 4.725a.88.88 0 0 1-.05.588 1.2 1.2 0 0 1-.35.437.97.97 0 0 1-.525.2.9.9 0 0 1-.575-.15z"},null,-1)])),_:1},8,["size"]))}}),M=f({__name:"SfIconStarFilled",props:{size:{type:String,default:z.base}},setup(e){return(u,t)=>(l(),m(a(I),{size:e.size,viewBox:"0 0 24 24","data-testid":"star-filled"},{default:i(()=>t[0]||(t[0]=[o("path",{d:"m12 18.275-4.15 2.5a.9.9 0 0 1-.575.15.97.97 0 0 1-.525-.2 1.2 1.2 0 0 1-.35-.437.88.88 0 0 1-.05-.588l1.1-4.725L3.775 11.8a.96.96 0 0 1-.312-.513 1 1 0 0 1 .037-.562 1.1 1.1 0 0 1 .3-.45q.2-.176.55-.225l4.85-.425 1.875-4.45q.125-.3.388-.45t.537-.15.538.15q.262.15.387.45l1.875 4.45 4.85.425q.35.05.55.225t.3.45.038.562a.96.96 0 0 1-.313.513l-3.675 3.175 1.1 4.725a.88.88 0 0 1-.05.588 1.2 1.2 0 0 1-.35.437.97.97 0 0 1-.525.2.9.9 0 0 1-.575-.15z"},null,-1)])),_:1},8,["size"]))}}),Q=f({__name:"SfIconStarHalf",props:{size:{type:String,default:z.base}},setup(e){return(u,t)=>(l(),m(a(I),{size:e.size,viewBox:"0 0 24 24","data-testid":"star-half"},{default:i(()=>t[0]||(t[0]=[o("path",{d:"M12 8.125v7.8l3.15 1.925-.825-3.6 2.775-2.4-3.65-.325zm0 10.15-4.15 2.5a.9.9 0 0 1-.575.15.97.97 0 0 1-.525-.2 1.2 1.2 0 0 1-.35-.437.88.88 0 0 1-.05-.588l1.1-4.725L3.775 11.8a.96.96 0 0 1-.312-.513 1 1 0 0 1 .037-.562 1.1 1.1 0 0 1 .3-.45q.2-.176.55-.225l4.85-.425 1.875-4.45q.125-.3.388-.45t.537-.15.538.15q.262.15.387.45l1.875 4.45 4.85.425q.35.05.55.225t.3.45.038.562a.96.96 0 0 1-.313.513l-3.675 3.175 1.1 4.725a.88.88 0 0 1-.05.588 1.2 1.2 0 0 1-.35.437.97.97 0 0 1-.525.2.9.9 0 0 1-.575-.15z"},null,-1)])),_:1},8,["size"]))}}),O=["ariaLabel","title"],J={[p.xs]:"text-xs",[p.sm]:"text-sm",[p.base]:"text-base",[p.lg]:"text-lg",[p.xl]:"text-xl"},K=f({__name:"SfRating",props:{size:{type:String,default:p.base},max:{type:Number,default:5},value:{type:Number,default:0},halfIncrement:{type:Boolean,default:!1},ariaLabel:{type:String,default:void 0}},setup(e){const u=e,{value:t,max:r,halfIncrement:v,ariaLabel:s}=V(u),S=d(()=>v.value?.5:1),_=d(()=>F(T(t.value,S.value),0,r.value)),b=d(()=>+!Number.isInteger(_.value)),q=d(()=>Math.ceil(_.value-b.value)),B=d(()=>r.value-q.value-b.value),P=d(()=>s?.value??`${t.value} out of ${r.value}`);return(re,se)=>(l(),g("span",{role:"img",ariaLabel:P.value,title:P.value,class:A(["inline-flex items-center text-warning-500",J[e.size]]),"data-testid":"rating"},[(l(!0),g(L,null,C(q.value,h=>(l(),m(a(M),{key:h,"aria-hidden":"true",class:"w-[1.5em] h-[1.5em]"}))),128)),b.value?(l(),m(a(Q),{key:0,"aria-hidden":"true",class:"w-[1.5em] h-[1.5em]"})):G("",!0),(l(!0),g(L,null,C(B.value,h=>(l(),m(a(H),{key:h,"aria-hidden":"true",class:"text-disabled-500 w-[1.5em] h-[1.5em]"}))),128))],10,O))}}),W={class:"border border-neutral-200 rounded-md hover:shadow-lg max-w-[300px]"},X={class:"relative"},Y=["src"],Z={class:"p-4 border-t border-neutral-200"},ee={class:"flex items-center pt-1"},te={class:"block pb-2 font-bold typography-text-lg"},oe=f({__name:"ProductCard",props:{product:{type:Object,required:!0}},setup(e){const{$sdk:u}=j(),t=e,r=async()=>{t.product?.firstVariant?.id&&await u().odoo.cartAdd({productId:t.product.firstVariant.id,quantity:1},{cartAdd:"123"})};return(v,s)=>(l(),g("div",W,[o("div",X,[n(a($),{href:"#"},{default:i(()=>[o("img",{src:`https://vsfdemo15.labs.odoogap.com${e.product.image}`,alt:"Great product",class:"block object-cover h-auto rounded-md aspect-square",width:300,height:300},null,8,Y)]),_:1}),n(a(w),{type:"button",variant:"tertiary",size:"sm",square:"",class:"absolute bottom-0 right-0 mr-2 mb-2 bg-white border border-neutral-200 !rounded-full","aria-label":"Add to wishlist"},{default:i(()=>[n(a(U),{size:"sm"})]),_:1})]),o("div",Z,[n(a($),{href:"#",variant:"secondary",class:"no-underline"},{default:i(()=>[y(k(e.product.name),1)]),_:1}),o("div",ee,[n(a(K),{size:"xs",value:5,max:5}),n(a($),{href:"#",variant:"secondary",class:"pl-1 no-underline"},{default:i(()=>[n(a(E),{size:"xs"},{default:i(()=>[...s[0]||(s[0]=[y("123",-1)])]),_:1})]),_:1})]),s[2]||(s[2]=o("p",{class:"block py-2 font-normal leading-5 typography-text-sm text-neutral-700"}," Lightweight • Non slip • Flexible outsole • Easy to wear on and off ",-1)),o("span",te,k(e.product.price?`$${e.product.price}`:"Price unavailable"),1),n(a(w),{type:"button",size:"sm",onClick:r},{prefix:i(()=>[n(a(R),{size:"sm"})]),default:i(()=>[s[1]||(s[1]=y(" Add to cart ",-1))]),_:1})])]))}});x`
    query ProductVariant($productTemplateId: Int, $combinationId: [Int]) {
        productVariant( productTemplateId: $productTemplateId combinationId: $combinationId) {
            product {
                id
                image
                variantPrice
                variantPriceAfterDiscount
                variantHasDiscountedPrice
                alternativeProducts{
                    id
                    typeId
                    visibility
                    status
                    name
                    displayName
                    sku
                    barcode
                    description
                  }
            }
            productTemplateId
            displayName
            price
            listPrice
            hasDiscountedPrice
        }
    }`;x`
  query LoadUser {
    ${N}
  }
`;x`
query(
  $search: String
  $filter: CategoryFilterInput
  $currentPage: Int
  $pageSize: Int
  $sort: CategorySortInput
) {
  categories(
    search: $search
    filter: $filter
    currentPage: $currentPage
    pageSize: $pageSize
    sort: $sort
  ) {
    categories {
      id
      name
      slug
      childs {
        id
        name
        slug
        childs {
          id
          name
          slug
        }
      }
      parent {
        id
        name
        slug
      }
    }
  }
}
`;x`
query(
  $filter: ProductFilterInput
  $currentPage: Int
  $pageSize: Int = 0
  $search: String
  $sort: ProductSortInput
) {
  products(
    filter: $filter
    currentPage: $currentPage
    pageSize: $pageSize
    search: $search
    sort: $sort
  ) {
    totalCount
    attributeValues {
      id
      name
      displayType
      name
      htmlColor
      search
      attribute{
        id
        name
      }
      
    }
    products {
      id
      name
      image
      imageFilename
      price
      firstVariant {
        id
      }
    }
  }
}
`;var ae=(e=>(e.ProductVariantQuery="ProductVariantQuery",e.LoadUserQuery="LoadUserQuery",e.GetCategories="GetCategories",e.GetProductTemplateList="GetProductTemplateList",e))(ae||{});export{E as C,ae as Q,oe as _,K as q};
