import Image from 'next/image'
import Link from 'next/link'
import { Element } from 'react-scroll'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Button, Input, Text, Textarea, Title } from 'rizzui'
import { sendRequest } from '@bas10/utils'
import toast from 'react-hot-toast'
import { ContactForm as ContactFormSchema, contactFormSchema } from '@/utils/validations'
import { useState } from 'react'

export const ContactForm = () => {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<ContactFormSchema>({
        resolver: zodResolver(contactFormSchema),
    })

    const [isLoading, setIsLoading] = useState<boolean>(false)

    const onSubmit = async (data: ContactFormSchema) => {
        setIsLoading(true)
        const { error } = await sendRequest<{ message: 'success' }>({
            method: 'POST',
            url: '/api/contact?type=form',
            body: data,
        })
        if (error) {
            toast.error(error.message)
        } else {
            toast.success('شكرًا على تواصلك معنا! فريقنا سيقوم بمراجعة استفسارك وسنعود إليك قريبًا بإذن الله.')
            reset()
        }
        setIsLoading(false)
    }

    return (
        <Element name="contact-us-section" className="mt-28 bg-[#F9FBF8] px-10 py-24">
            <div className="flex md:flex-row flex-col gap-12">
                <form
                    className="grow"
                    onSubmit={handleSubmit(onSubmit)}
                >
                    <div className="flex flex-col gap-6">
                        <Title className="md:text-xl text-lg font-semibold mb-2">تواصل معنا</Title>

                        <Input
                            {...register('email')}
                            placeholder="البريد الإلكتروني"
                            error={errors?.email?.message}
                            errorClassName="text-red-600"
                            inputClassName="bg-[#F4F6F3] [border:none] text-[#444846] text-base md:py-7 md:px-6 py-5 px-4 rounded-2xl"
                        />

                        <Input
                            {...register('name')}
                            placeholder="الاسم الثنائي"
                            error={errors?.name?.message}
                            errorClassName="text-red-600"
                            inputClassName="bg-[#F4F6F3] [border:none] text-[#444846] text-base md:py-7 md:px-6 py-5 px-4 rounded-2xl"
                        />

                        <Input
                            {...register('subject')}
                            placeholder="عنوان الرسالة"
                            error={errors?.subject?.message}
                            errorClassName="text-red-600"
                            inputClassName="bg-[#F4F6F3] [border:none] text-[#444846] text-base md:py-7 md:px-6 py-5 px-4 rounded-2xl"
                        />

                        <Textarea
                            {...register('message')}
                            placeholder="نص الرسالة"
                            error={errors?.message?.message}
                            errorClassName="text-red-600"
                            textareaClassName="bg-[#F4F6F3] [border:none] text-[#444846] text-base md:py-7 md:px-6 py-5 px-4 rounded-2xl"
                        />

                        <div className="mt-2">
                            <Button
                                type="submit"
                                size="lg"
                                rounded="pill"
                                className="w-full py-4 bg-[#00C1A1] text-white hover:text-[#00C1A1] hover:border-[#00C1A1]"
                                isLoading={isLoading}
                            >
                                إرسال
                            </Button>
                        </div>
                    </div>
                </form>

                <div className="grow flex flex-col gap-12">
                    <div className="flex flex-col gap-6">
                        <Title className="md:text-xl text-lg font-semibold">متوفر على:</Title>

                        <a href="https://apps.apple.com/eg/app/bas10-%D8%A8%D8%B3%D8%AA%D9%86/id6636548497" target="_blank">
                            <div className="p-6 flex flex-row gap-4 rounded-[12px] bg-[#F4F6F3] items-center">
                                <Image
                                    alt="App Store"
                                    src="/images/apple-icon.svg"
                                    height={36}
                                    width={36}
                                />

                                <Text className="text-lg">
                                    متجر التطبيقات
                                </Text>
                            </div>
                        </a>

                        <Title className="md:text-xl text-lg font-semibold">قريباً على:</Title>

                        <div className="p-6 flex flex-row gap-4 rounded-[12px] bg-[#F4F6F3] items-center">
                            <Image
                                alt="Google Play"
                                src="/images/google-play-icon.svg"
                                height={36}
                                width={36}
                            />

                            <Text className="text-lg">
                                جوجل بلاي
                            </Text>
                        </div>

                        <div className="p-6 flex flex-row gap-4 rounded-[12px] bg-[#F4F6F3] items-center">
                            <Image
                                alt="Web"
                                src="/images/web-icon.svg"
                                height={36}
                                width={36}
                            />

                            <Text className="text-lg">
                                تطبيق الويب
                            </Text>
                        </div>
                    </div>

                    <div className="flex flex-row justify-center gap-12">
                        <Link
                            href="https://sa.linkedin.com/company/bas-10"
                            target="_blank"
                        >
                            <Image
                                alt="Linkedin"
                                src="/images/icon-linkedin.svg"
                                height={32}
                                width={32}
                            />
                        </Link>

                        <Link
                            href="https://x.com/bas10ar"
                            target="_blank"
                        >
                            <Image
                                alt="X"
                                src="/images/icon-x.svg"
                                height={32}
                                width={32}
                            />
                        </Link>
                    </div>
                </div>
            </div>
        </Element>
    )
}
