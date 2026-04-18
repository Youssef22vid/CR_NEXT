"use client"
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "src/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "src/components/ui/form";
import * as z from 'zod'
import {zodResolver} from "@hookform/resolvers/zod" 
import { Input } from "src/components/ui/input";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";


export default  function Register() {
     const [Btnloader, setBtnloader] = useState<boolean>(true)

  const router = useRouter()

  const registerSchema = z.object({
    name: z.string().nonempty("name is required").min(3,"must be at least 3 char"),
    email: z.email("enter valid email"),
    password: z.string().nonempty('password is required').regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/),
    rePassword: z.string().nonempty('password is required').regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,"enter valid password"),
    phone: z.string().nonempty("phone is required").regex(/^01[0-2,5]{1}[0-9]{8}$/,"enter valid phone number"),
  }).refine((obj)=>{
    return obj.password == obj.rePassword;
  },{
    path:['rePassword'],
    error:"confirm password not match"
  })

 
  const form = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: ""
    },
  })

  
  async function onSubmit(values: z.infer<typeof registerSchema>) {
    setBtnloader(false) 
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      })

      const data = await res.json()

      if (data.message === "success") {
        const signInResult = await signIn("credentials", {
          email: values.email,
          password: values.password,
          redirect: false,
        });

        if (signInResult?.ok) {
          toast.success("تم إنشاء الحساب وتسجيل الدخول بنجاح!");
          router.push("/products");
        } else {
          toast.success("تم إنشاء الحساب بنجاح! من فضلك سجل الدخول.");
          router.push("/login");
        }
      } else {
        toast.error(data.message);
      }
    } catch {
      toast.error("حدث خطأ ما، حاول مرة أخرى")
    } finally {
      setBtnloader(true) 
    }
  }

  return (
    <div className="container mx-auto py-10 max-w-lg">
        <h2 className="text-2xl font-bold mb-6 text-center">Register Now</h2>
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                {/* حقل الاسم */}
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Name</FormLabel>
                            <FormControl>
                                <Input placeholder="Youssef Mohamed" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                
                {/* حقل الإيميل */}
                <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                                <Input type="email" placeholder="example@mail.com" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {/* حقل الباسورد */}
                <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Password</FormLabel>
                            <FormControl>
                                <Input type="password" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {/* تأكيد الباسورد */}
                <FormField
                    control={form.control}
                    name="rePassword"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Confirm Password</FormLabel>
                            <FormControl>
                                <Input type="password" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {/* رقم الهاتف */}
                <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Phone</FormLabel>
                            <FormControl>
                                <Input placeholder="010..." {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <Button disabled={!Btnloader} type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700">
                    { !Btnloader ? "Loading..." : "Register Now" }
                </Button>
            </form>
        </Form>
    </div>
  )
}