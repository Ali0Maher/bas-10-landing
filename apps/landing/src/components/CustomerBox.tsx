import { Accordion, Alert, Button, cn, Input, Text, Title } from 'rizzui'
import { FeatureBox } from './FeatureBox'
import Image from 'next/image'
import { PiPlus } from 'react-icons/pi'
import { AccountSwitcher, type AccountSwitcherProps } from './AccountSwitcher'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { CustomerForm, customerFormSchema } from '@/utils/validations'
import { useState } from 'react'
import { sendRequest } from '@bas10/utils'
import toast from 'react-hot-toast'
import { Element } from 'react-scroll'

const accordionQuestions = [
    {
        title: 'كيف أبحث عن الخبير المناسب لمشكلتي؟',
        content: 'يمكنك استخدام خيارات البحث والفرز على المنصة لتحديد المجال والتخصص الذي تحتاج إليه، ومن ثم استعراض قائمة الخبراء المتاحين حسب الوقت المناسب لك، وكذلك حسب تقييم ورأي الباذرين السابقين، واختيار الأنسب لمشكلتك.',
    },
    {
        title: 'ماهي تكلفة الجلسة مع الخبير؟',
        content: 'تختلف تكلفة الجلسة حسب الخبير وتخصصه. يمكنك الاطلاع على أسعار الجلسات عند اختيارك للخبير قبل الحجز.',
    },
    {
        title: 'كيف يمكنني حجز جلسة مع الخبير؟',
        content: 'بعد اختيارك للخبير المناسب، يمكنك تحديد الوقت المتاح لحجز الجلسة من خلال النظام الإلكتروني للمنصة والدفع عبر الوسائل المتاحة.',
    },
    {
        title: 'هل يمكنني تعديل أو إلغاء حجز الجلسة؟',
        content: 'نعم، يمكنك تعديل أو إلغاء حجز الجلسة قبل الموعد المحدد وفقًا لسياسة الإلغاء المتبعة على المنصة.',
    },
    {
        title: 'ماذا إذا لم تسر الجلسة على ما يرام لسبب تقني؟',
        content: 'في حال حدوث مشكلة تقنية، يمكنك التواصل مع فريق الدعم الفني لحل المشكلة فورًا، وفي حال عدم حل المشكلة سيتاح لك إعادة جدولة الوقت المتبقي من الجلسة مع البستاني، أو استرداد القيمة الموازية له.',
    },
    {
        title: 'ماذا إذا لم تسر الجلسة على ما يرام بسبب عدم رضاي عن البستاني؟',
        content: 'إذا لم تكن راضيًا عن مستوى المشورة والخدمة المقدمة، تعطى الخيار باسترداد قيمة الجلسة أو إعادة جدولة الجلسة مع بستاني آخر.',
    }
]

export const CustomerBox = ({ type, onSwitch }: AccountSwitcherProps) => {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<CustomerForm>({
        resolver: zodResolver(customerFormSchema),
    })

    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [isSuccess, setIsSuccess] = useState<boolean>(false)

    const onSubmit = async (data: CustomerForm) => {
        setIsLoading(true)
        const { error } = await sendRequest<{ message: 'success' }>({
            method: 'POST',
            url: '/api/contact?type=customer',
            body: data,
        })
        if (error) {
            toast.error(error.message)
        } else {
            setIsSuccess(true)
            reset()
        }
        setIsLoading(false)
    }

    return (
        <section className="mt-8">
            <div>
                <AccountSwitcher
                    type={type}
                    onSwitch={onSwitch}
                    className="mb-8"
                />

                <FeatureBox.Container className="grid-cols-1 md:grid-cols-3 gap-6">
                    <FeatureBox
                        className="bg-[#F9F4F9] px-10 pt-12 justify-between"
                        wrapperClassName="m-0"
                        titleClassName="text-base md:text-lg font-normal text-center"
                        title="مجالاتنا متعددة.. والتخصصات الفرعية كذلك"
                    >
                        <Image
                            src="/images/Frame-419.png"
                            alt="Consultant Box 1"
                            height={400}
                            width={400}
                        />
                    </FeatureBox>

                    <FeatureBox
                        className="bg-[#F9F4F9] px-10 pt-12"
                        wrapperClassName="m-0"
                        titleClassName="text-base md:text-lg font-normal text-center"
                        title="اختر من البستانيين المتصلين حالياً"
                    >
                        <Image
                            src="/images/09.png"
                            alt="Consultant Box 2"
                            height={400}
                            width={400}
                            className="mt-10"
                        />
                    </FeatureBox>

                    <FeatureBox
                        className="bg-[#F9F4F9] px-10 pt-12 justify-between"
                        wrapperClassName="m-0"
                        titleClassName="text-base md:text-lg font-normal text-center"
                        title="مدة الجلسة الواحدة  10 دقائق، ويمكنك مضاعفتها قبل واثناء الجلسة "
                    >
                        <Image
                            src="/images/Frame-414.png"
                            alt="Consultant Box 3"
                            height={400}
                            width={400}
                        />
                    </FeatureBox>
                </FeatureBox.Container>

                <FeatureBox.Container className="grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                    <FeatureBox
                        className="bg-[#F9F4F9] px-10 pt-12 justify-between"
                        wrapperClassName="m-0"
                        titleClassName="text-base md:text-lg font-normal text-center"
                        title="الوصول للبستاني الأنسب لك سهل ومرتب وسريع"
                    >
                        <Image
                            src="/images/02.png"
                            alt="Consultant Box 4"
                            height={315}
                            width={315}
                        />
                    </FeatureBox>

                    <FeatureBox
                        className="bg-[#F9F4F9] px-10 pt-12"
                        wrapperClassName="m-0 w-full"
                        titleClassName="text-base md:text-lg font-normal text-center mb-10"
                        title="كذلك حجز الجلسة معه "
                    >
                        <Image
                            src="/images/01.png"
                            alt="Consultant Box 5"
                            height={400}
                            width={400}
                        />
                    </FeatureBox>

                    <FeatureBox
                        className="relative bg-[#F9F4F9] px-10 pt-12 justify-between"
                        wrapperClassName="m-0"
                        titleClassName="text-base md:text-lg font-normal text-center"
                        title="تقييمنا بالأزهار لأننا في بستان"
                    >
                        <Image
                            src="/images/03-1.png"
                            alt="Consultant Box 6"
                            height={400}
                            width={400}
                        />
                    </FeatureBox>

                    <FeatureBox
                        className="relative bg-[#F9F4F9] px-10 pt-12 justify-between"
                        wrapperClassName="m-0"
                        titleClassName="text-base md:text-lg font-normal text-center"
                        title="عدد الجلسات بالأشجار"
                    >
                        <Image
                            src="/images/03.png"
                            alt="Consultant Box 7"
                            height={400}
                            width={400}
                            className="z-10"
                        />
                    </FeatureBox>

                    <FeatureBox
                        className="relative bg-[#F9F4F9] px-10 pt-12 justify-between"
                        wrapperClassName="m-0"
                        titleClassName="text-base md:text-lg font-normal text-center"
                        title="الجلسة قبل أن تتم نسميها بذرة"
                    >
                        <Image
                            src="/images/08.png"
                            alt="Consultant Box 8"
                            height={400}
                            width={400}
                        />
                    </FeatureBox>

                    <FeatureBox
                        className="relative bg-[#F9F4F9] px-10 pt-12 justify-between"
                        wrapperClassName="m-0"
                        titleClassName="text-base md:text-lg font-normal text-center"
                        title="وإذا تمت تكون عند الباذر ثمرة "
                    >
                        <Image
                            src="/images/07.png"
                            alt="Consultant Box 9"
                            height={400}
                            width={400}
                            className="z-10"
                        />
                    </FeatureBox>

                    <FeatureBox
                        className="bg-[#F9F4F9] px-10 pt-12"
                        wrapperClassName="m-0 w-full"
                        titleClassName="text-base md:text-lg font-normal text-start mb-10"
                        title="اعرف البستاني جيدًا.. من خلال سيرته وتقييمه"
                    >
                        <Image
                            src="/images/04.png"
                            alt="Consultant Box 10"
                            height={400}
                            width={400}
                        />
                    </FeatureBox>

                    <FeatureBox
                        className="bg-[#F9F4F9] px-10 pt-12 justify-between"
                        wrapperClassName="m-0"
                        titleClassName="text-base md:text-lg font-normal text-center"
                        title="ادفع بشكل سهل وآمن.. وأحيانًا مجاني!"
                    >
                        <Image
                            src="/images/05.png"
                            alt="Consultant Box 11"
                            height={400}
                            width={400}
                        />
                    </FeatureBox>
                </FeatureBox.Container>

                <div className="bg-[#FAF5F9] rounded-2xl mt-16 px-5">
                    {accordionQuestions.map((item) => (
                        <Accordion
                            key={item.title}
                            defaultOpen={false}
                            className="my-2 border-b border-[#f4f0f4] last-of-type:border-b-0"
                        >
                            <Accordion.Header>
                                {({ open }) => (
                                    <div className="flex w-full cursor-pointer items-center justify-between py-5">
                                        <Text className="text-base md:text-lg text-[#1D1B1E] text-start">{item.title}</Text>
                                        <div
                                            className={cn(
                                                'h-5 w-5 transform transition-transform duration-300',
                                                open && '-rotate-45'
                                            )}
                                        >
                                            <PiPlus />
                                        </div>
                                    </div>
                                )}
                            </Accordion.Header>
                            <Accordion.Body className="pb-3 ps-2 md:pb-5 md:ps-5">
                                <Text className="text-[#48464A] text-sm md:text-base font-normal">
                                    {item.content}
                                </Text>
                            </Accordion.Body>
                        </Accordion>
                    ))}
                </div>

                <Element name="consultant-contact" className="bg-[#9966FF] flex justify-between items-center px-10 md:pt-8 md:!pb-0 py-8 mt-16 gap-12 rounded-[56px]">
                    <div className="flex-1 flex flex-col gap-12">
                        <div>
                            <Title className="text-white text-4xl md:text-5xl mb-8 font-bold">سجل كباذر الآن!</Title>
                            <Text className="text-white text-base md:text-lg font-medium max-w-[500px]">
                                سننطلق قريبًا بإذن الله، سجل اهتمامك وحسابك الآن، واحصل على 5 جلسات مجانية عند الإطلاق.
                            </Text>
                        </div>

                        {!isSuccess ? (
                            <form
                                onSubmit={handleSubmit(onSubmit)}
                            >
                                <Input
                                    {...register('email')}
                                    size="lg"
                                    placeholder="البريد الإلكتروني"
                                    inputClassName="border-transparent bg-[#FAF5F9] text-[#999999] !pe-1"
                                    type="email"
                                    rounded="pill"
                                    error={errors?.email?.message}
                                    errorClassName="text-red-600"
                                    suffix={(
                                        <Button
                                            type="submit"
                                            className="bg-[#9966FF] text-white hover:text-[#9966FF]"
                                            rounded="pill"
                                            isLoading={isLoading}
                                        >
                                            انضم الآن
                                        </Button>
                                    )}
                                />
                            </form>
                        ) : (
                            <Alert color="success" variant="flat">
                                <Text>
                                    سعداء بك وبرغبتك في الانضمام إلى مجتمع بستن!
                                    حيث ننقل المعرفة والخبرة إليك بأسرع وأجمل طريقة.
                                    ترقب المزيد قريبًا بإذن الله.
                                </Text>
                            </Alert>
                        )}
                    </div>
                    <div className="flex-1 md:flex justify-center hidden">
                        <Image
                            src="/images/Frame-538.png"
                            alt="Contact Us"
                            width={500}
                            height={700}
                        />
                    </div>
                </Element>
            </div>
        </section>
    )
}
