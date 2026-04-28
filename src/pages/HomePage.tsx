import landingImage from '../assets/landing.png';

export default function HomePage() {
  return (
    <div
    className="felx flex-col gap-12">
        <div className="bg-white rounded-lg shadow-md py-8
        flex flex-col gap-5 text-center -mt">
            <h1 className="text-5x1 font-bold tracking-tight
            text-orange-500">
                Disfruta tu comida para llevar
            </h1>
            <span className="text-x1">
                ¡Tu comida esta en un colo click!
            </span>
            <div className='grid md:grid-cols-2 gap-5'>
                <img src={landingImage}/>
                <div className='flex flex-col items-center
                justify-center gap-4 text-center'>
                    <span className='font-bold text-3xl tracking-tighter'>
                        Pide comida para llevar aún más rapido
                    </span>
                </div>
            </div>
        </div>
    </div>
  )
}
