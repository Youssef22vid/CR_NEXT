"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { signIn } from "next-auth/react"
import { useState } from "react"


const LoginFormSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(1, { message: "Password is required" })
})

type LoginPayload = z.infer<typeof LoginFormSchema>


export default function LoginForm() {
  const [btnLoader, setBtnLoader] = useState<boolean>(false)
  const router = useRouter()

  const form = useForm<LoginPayload>({
    resolver: zodResolver(LoginFormSchema),
    defaultValues: {
      email: "",
      password: ""
    },
  })

  async function onSubmit(values: LoginPayload) {
    setBtnLoader(true)
    try {

      const res = await signIn("credentials", {
        email: values.email,
        password: values.password,
        redirect: false,
      })

      if (res?.ok) {
        toast.success("Login success !", { position: "top-center" })
        
     
        setTimeout(() => {
          router.push("/products")
          router.refresh() 
        }, 1000)

      } else {
     
        toast.error(res?.error || "Invalid email or password", { position: "top-center" })
        setBtnLoader(false)
      }
    } catch {
      toast.error("An error occurred. Please try again.")
      setBtnLoader(false)
    }
  }

  return (
    <section className="py-20 min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md mx-auto px-4">
        <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100">
          <h1 className="font-bold text-3xl mb-8 text-emerald-600 text-center">Login</h1>
          
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-gray-700">Email Address</FormLabel>
                    <FormControl>
                      <Input placeholder="name@example.com" {...field} type="email" className="focus:border-emerald-500" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-gray-700">Password</FormLabel>
                    <FormControl>
                      <Input placeholder="********" {...field} type="password" className="focus:border-emerald-500" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex flex-col gap-4">
                <Link href="/forgetpassword" className="text-sm text-gray-500 hover:text-emerald-600 transition-colors">
                  Forgot password?
                </Link>

                <Button 
                  type="submit" 
                  disabled={btnLoader} 
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-6"
                >
                  {btnLoader ? "Logging in..." : "Login"}
                </Button>

                <p className="text-center text-sm text-gray-600 mt-2">
                  Don&apos;t have an account?{" "}
                  <Link href="/register" className="text-emerald-600 font-bold hover:underline">
                    Register Now
                  </Link>
                </p>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </section>
  )
}