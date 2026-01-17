import{g as $,z as f,l as S,A as h,q as y,o as P,w as v,y as u,B as b,a as x,D as N,al as C,n as M,j as s,a1 as V}from"./bWPs-Wmj.js";import{g as k}from"./kqr139Uk.js";import{$ as r,p as z,g as t}from"./BcLZJNTr.js";const B={[r.sm]:" h-[32px]",[r.base]:"h-[40px]",[r.lg]:"h-[48px]"},j=$({inheritAttrs:!1,__name:"SfInput",props:{modelValue:{type:[String,Number],default:""},wrapperTag:{type:[String,Object],default:"span"},size:{type:String,default:r.base},invalid:{type:Boolean,default:!1},wrapperClass:{type:[String,Object],default:""}},emits:["update:modelValue"],setup(e,{emit:d}){const p=e,m=d,{modelValue:g,invalid:n}=f(p),{isFocusVisible:w}=k({isTextInput:!0}),i=S(),o=h({get:()=>g.value??i.value,set:a=>{m("update:modelValue",a),i.value=a}});return(a,l)=>(P(),y(V(e.wrapperTag),{class:M(["flex items-center gap-2 px-4 bg-white rounded-md ring-1 text-neutral-500 hover:ring-primary-700 focus-within:caret-primary-700 active:caret-primary-700 active:ring-primary-700 active:ring-2 focus-within:ring-primary-700 focus-within:ring-2",{"ring-2 ring-negative-700":s(n),"ring-1 ring-neutral-300":!s(n),"focus-within:outline focus-within:outline-offset":s(w)},B[e.size],e.wrapperClass]),"data-testid":"input"},{default:v(()=>[u(a.$slots,"prefix"),b(x("input",N({"onUpdate:modelValue":l[0]||(l[0]=c=>o.value=c),class:"min-w-[80px] w-full text-base outline-none appearance-none text-neutral-900 disabled:cursor-not-allowed disabled:bg-transparent read-only:bg-transparent",size:1,"data-testid":"input-field"},a.$attrs),null,16),[[C,o.value]]),u(a.$slots,"suffix")]),_:3},8,["class"]))}});t`
mutation($email: String!, $password: String!) {
  login(email: $email, password: $password) {
    user {
      id
      name
      email
      ${z}
    }
  }
}`;t`
mutation {
    logout
  }
`;t`
mutation register($companyName: String!, $firstName: String!, $lastName: String!, $email: String!, $location : String!$password: String!, $phoneNumber: String!) {
    register(companyName: $companyName, firstName: $firstName, lastName: $lastName, email: $email, location: $location, password: $password,  phoneNumber: $phoneNumber) {
      partner{
        id
        name
        street
        street2
        city
        state
        {
          id 
        }
        country
        {
          id
        }
        email
        phone
      }
    }
  }`;t`
mutation($email: String!) {
    resetPassword(email: $email) {
      id
      name
      email
    }
  }
`;t`
mutation($currentPassword: String!, $newPassword: String!){
    updatePassword(currentPassword: $currentPassword, newPassword: $newPassword) {
      id
    }
  }
`;t`
mutation($newPassword: String!, $token: String!) {
    changePassword(newPassword: $newPassword, token: $token) {
      id
      name
      email
    }
  }
`;var A=(e=>(e.LoginMutation="LoginMutation",e.LogoutMutation="LogoutMutation",e.CreateNewAccountMutation="CreateNewAccountMutation",e.SendResetPasswordMutation="SendResetPasswordMutation",e.UpdatePasswordMutation="UpdatePasswordMutation",e.ChangePasswordMutation="ChangePasswordMutation",e))(A||{});export{j as F,A as M};
