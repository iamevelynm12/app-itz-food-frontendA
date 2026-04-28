import { Auth0Provider } from "@auth0/auth0-react";
import { useNavigate } from "react-router";

type props={
    children: React.ReactNode
}

function auth0ProviderWithNavigate({children}:props) {
    const navigate = useNavigate();
    const domain=import.meta.env.VITE_AUTH0_DOMAIN;
    const clientId=import.meta.env.VITE_AUTH0_CLIENT_ID;
    const redirectUri=import.meta.env.VITE_AUTHO_CALLBACK_URL;
    const audience =import.meta.env.VITE_AUTH0_AUDIENCE;


    console.log("audience "+audience)

    

    if(!domain || !clientId || !redirectUri || audience){
        throw new Error ('Error al inicializar Auth0');
    }

    const onRedirectCallback = ()=>{
       navigate('/auth-callback')
    }


  return (
    <Auth0Provider
    domain={domain}
    clientId={clientId}
    authorizationParams={{
        redirect_uri: redirectUri,
        audience: audience
    }}
    onRedirectCallback={onRedirectCallback}
   >
    {children}
   </Auth0Provider> 
  )
}

export default auth0ProviderWithNavigate
