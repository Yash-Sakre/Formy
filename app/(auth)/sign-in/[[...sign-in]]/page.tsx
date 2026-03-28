import { SignIn } from '@clerk/nextjs'
import { dark } from '@clerk/themes'

export default function Page() {
  return (
    <SignIn
      appearance={{
        baseTheme: dark,
      }}
      path="/sign-in"
      routing="path"
      signUpUrl="/sign-up"
      afterSignInUrl="/"
    />
  )
}