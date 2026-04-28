import Footer from "@/components/Footer"
import Header from "@/components/Headers"
import Hero from "@/components/Hero"

type Props= {
 children:React.ReactNode
}


function Layouts({children}:Props) {
  return (
    <div className="flex- flex-col min-h*screen">
        <Header/>
        <Hero/>

        <div className="container mx-auto flex-1 py-10">
            {children}
        </div>
        <Footer/>
        </div>
  )
}

Layouts.propTypes = {}

export default Layouts
