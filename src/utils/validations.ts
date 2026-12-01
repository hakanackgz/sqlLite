 import * as Yup from 'yup';
 
 const addNewUserValidation = Yup.object().shape({
   email: Yup.string().email('Geçersiz email').required('Zorunlu'),
   name:Yup.string().required("Zorunlu"),
   surname:Yup.string().required("Zorunlu"),
   phone:Yup.number().required("Zorunlu")
 });
const addNewNoteValidation=Yup.object().shape({
title:Yup.string().required("Zorunlu"),  
description:Yup.string().required("Zorunlu"),  
date:Yup.string().required("Zorunlu"),  
type:Yup.string().required("Zorunlu"),  
})
 export {addNewUserValidation,addNewNoteValidation}