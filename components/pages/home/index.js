import { useEffect } from "react";
import { useRouter } from "next/router"
import withAuthSecurity from 'hocs/withAuthSecurity';

const HomePage = () => {
  const router = useRouter()

  useEffect(() => {
    router.replace("/dashboard")
  })

  return null
}

export default withAuthSecurity(HomePage);