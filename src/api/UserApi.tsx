//Variable cn la direccion del backend
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
import type { User } from './types';
import {useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth0 } from '@auth0/auth0-react';


//funcion para crar un usuraio en el backend
export function usecreateUser(){
    const queryClient =useQueryClient();
    const {getAccessTokenSilently} = useAuth0();
    
    //peticion al backend para crear el usuario
    const createUserRequest =async (user: User)=>{
        const accessToken = await getAccessTokenSilently();
        const res =await fetch(API_BASE_URL +"/api/user",{
            method:'POST',
            headers:{
                Authorization: 'Bearer ' + accessToken,
                'Content-Type' : 'application/json'
            },
            body: JSON.stringify(user)
        });

        if (!res.ok){// el backend regresa un error 500
            console.log(res);
            throw new Error('Error al crear el usuario');
        }
            //si el backend regresa un res0 200 0 201 its OK
        return res.json();
    };//fin createuserRequest

    return useMutation({
        mutationFn: (user: User)=> createUserRequest(user),
        onError: (err)=>{
            console.log(err);
        throw new Error ('Error al crear el usuario');
            },
        onSuccess: (user)=>{
            console.log(user);
            queryClient.invalidateQueries({queryKey: ['user']})
        }
    });//fin del return
};//fin createuser