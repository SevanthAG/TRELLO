import { Footer, Navbar } from '@/components/Landing'
import LogoutButton from '@/components/LogoutButton'
import UpdateOrgButton from '@/components/Setting/UpdateOrgButton'

const Setting = () => {
  return (
    <div>
      <div>
      <Navbar />
      <UpdateOrgButton />
      </div>
      <LogoutButton />
      <div>
      <Footer />
      </div>
    </div>
  )
}

export default Setting