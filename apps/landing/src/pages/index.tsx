import { SectionBadge } from '@/components/SectionBadge'
import { Header } from '@/components/Header'
import { Seo } from '@/components/Seo'
import { Title, Text, Badge } from 'rizzui'
import { FeatureBox } from '@/components/FeatureBox'
import {
    PiEyeDuotone,
    PiCrownDuotone,
    PiEnvelopeDuotone
} from 'react-icons/pi'
import { ConsultantBox } from '@/components/ConsultantBox'
import { CustomerBox } from '@/components/CustomerBox'
import Image from 'next/image'
import { Footer } from '@/components/Footer'
import { useState } from 'react'
import { AccountType } from '@/components/type'
import { SoonBadge } from '@/components/SoonBadge'
import { ContactForm } from '@/components/ContactForm'
import { Element } from 'react-scroll'
import { useRouter } from 'next/router'

export default function Page() {
    const { query } = useRouter()

    const [type, setType] = useState<AccountType>('consultant')

    return (
        <div className="relative bg-white w-full overflow-hidden text-right text-xl font-alexandria">
            <Seo title="الرئيسية" />

            {query.for !== 'mobile' && (
                <>
                    <SoonBadge />
                    <Header />
                </>
            )}

            <Element name="why-section" className="relative mt-24">
                <div className="relative w-full md:px-52 px-4 flex flex-col items-center justify-center text-center m-auto">
                    <SectionBadge />

                    <div className="mt-8 max-w-[calc(50%+340px)]">
                        <div>
                            <Title className="md:text-6xl text-5xl font-bold md:leading-relaxed text-[#1D1B1E]" as="h1">
                                جلسات استشارية فورية مختصرة جوالة!
                            </Title>

                            <Text className="m-auto mt-6 text-center md:text-xl text-base leading-loose font-normal text-[#48464A]">
                                منصة مبتكرة تهدف إلى ربط الخبراء في مختلف المجالات بالمستخدمين الذين يبحثون عن نصائح وحلول سريعة وفورية وفعّالة عبر جلسات فيديو أو صوت مدتها 10 دقائق.
                            </Text>
                        </div>

                        <div className="relative flex justify-center md:mt-24 mt-16">
                            <Image
                                width={900}
                                height={480}
                                alt="Group Mask"
                                src="/images/mask-group.png"
                                className="absolute bottom-[-10%] z-0"
                            />

                            <Image
                                width={660}
                                height={500}
                                alt="Group 1"
                                src="/images/group-1.png"
                                className="z-10"
                            />
                        </div>
                    </div>
                </div>
            </Element>

            <section className="mt-24 md:px-56 px-10 md:pt-[96px]">
                <Title className="text-center text-3xl md:text-4xl mb-12 font-semibold">
                    اسمنا بستن |  BAS10
                </Title>

                <FeatureBox.Container className="md:grid-cols-2 grid-cols-1 gap-8 mb-14">
                    <FeatureBox
                        className="bg-[#F9FBF8] rounded-[40px] p-[46px]"
                        textClassName="text-xl"
                        description="لأن مشاركتك المعرفة هي بمثابة الزراعة والبستنة، فكل جلسة تنقل فيها معرفتك وخبرتك تمثّل شجرة تزرعها في بستانك العامر بما ينفع الناس."
                    >
                        <Image
                            alt="Logo Horizontal"
                            src="/images/logo-group-2.png"
                            width={440}
                            height={112}
                            className="mt-40"
                        />
                    </FeatureBox>

                    <FeatureBox
                        className="bg-[#F9FBF8] rounded-[40px] p-[46px] justify-between"
                        textClassName="text-xl"
                        description="بستن (Bas10) تعني كذلك (بس 10 دقائق)، المدة التي نتوقع ونحن في عصر السرعة والإيجاز أنها كافية لإتمام جلسة سريعة، مع إمكانية تمديدها. "
                    >
                        <Image
                            alt="Logo Horizontal"
                            src="/images/logo-group-3.png"
                            width={440}
                            height={282}
                            className="mt-20"
                        />
                    </FeatureBox>
                </FeatureBox.Container>
            </section>

            <section className="md:px-56 px-10 md:pt-[96px] pb-24">
                <FeatureBox.Container className="md:grid-cols-2 grid-cols-1 gap-8">
                    <FeatureBox
                        className="bg-[#F9FFFE] rounded-[40px] px-8 py-6 relative"
                        wrapperClassName="m-0"
                        icon={
                            <Image
                                alt="Consultant"
                                src="/images/24.png"
                                height={700}
                                width={400}
                            />
                        }
                    >
                        <div className="flex flex-col gap-4 py-6 px-8 rounded-[24px] bg-[#F4F6F3] w-full">
                            <Title className="md:text-2xl text-xl font-bold">
                                <span className="text-[#00C1A1]">البستاني</span> عندنا
                            </Title>
                            <Text className="text-base">
                                هو الخبير في مجاله أيًا كان، فهو الذي يسقي الأفكار من معين خبرته ويحولها إلى أشجار في بستانه، وثمار في حياة الباذر
                            </Text>
                        </div>
                    </FeatureBox>

                    <FeatureBox
                        className="bg-[#FFFBFF] rounded-[40px] px-8 py-6 relative"
                        wrapperClassName="m-0"
                        icon={
                            <Image
                                alt="Consultant"
                                src="/images/13.png"
                                height={700}
                                width={400}
                            />
                        }
                    >
                        <div className="flex flex-col gap-4 py-6 px-8 rounded-[24px] bg-[#F4F6F3] w-full">
                            <Title className="md:text-2xl text-xl font-bold">
                                <span className="text-[#9966FF]">الباذر</span> عندنا
                            </Title>
                            <Text className="text-base">
                                هو الباحث عن حلول لمشكلته أو تطوير لفكرته، وحين يجد البستاني المناسب، فإنه يسقي بذرته لتغدو ثمرة من ثمار حياته المثمرة والمزدهرة.
                            </Text>
                        </div>
                    </FeatureBox>
                </FeatureBox.Container>

                {type === 'consultant' ? (
                    <Element name="consultant-section">
                        <ConsultantBox
                            type={type}
                            onSwitch={(type) => setType(type)}
                        />
                    </Element>
                ) : (
                    <Element name="customer-section">
                        <CustomerBox
                            type={type}
                            onSwitch={(type) => setType(type)}
                        />
                    </Element>
                )}

                <Element name="goal-section" className="flex flex-col mt-28 items-center gap-4">
                    <Badge className="md:text-base text-sm font-normal p-3 bg-[#00C1A1] text-white">
                        هدفنا في (بستن Bas10)
                    </Badge>

                    <Title className="text-center md:text-4xl text-2xl font-semibold leading-relaxed">
                        تسهيل نقل المعارف والخبرات وتقديم تجربة مفيدة ومثمرة للطرفين: الخبير والباحث، (أو البستاني والباذر).
                    </Title>
                </Element>

                <div className="mt-20">
                    <FeatureBox.Container className="md:grid-cols-3 grid-cols-1 gap-8">
                        <FeatureBox
                            className="items-start p-10 rounded-[24px] bg-[#F9FBF8]"
                            wrapperClassName="mb-6"
                            iconClassName="mb-6"
                            titleClassName="text-2xl font-medium"
                            textClassName="text-base text-start text-[#464747]"
                            icon={<PiEyeDuotone className="h-16 w-16 p-3 rounded-full bg-[#32C2A1]" fill="white" />}
                            title="رؤيتنا"
                            description="أن نصبح الوجهة الأولى للحصول على الاستشارات القصيرة والمفيدة من الخبراء حول العالم."
                        />
                        <FeatureBox
                            className="items-start p-10 rounded-[24px] bg-[#F9FBF8]"
                            wrapperClassName="mb-6"
                            iconClassName="mb-6"
                            titleClassName="text-2xl font-medium"
                            textClassName="text-base text-start text-[#464747]"
                            icon={<PiCrownDuotone className="h-16 w-16 p-3 rounded-full bg-[#32C2A1]" fill="white" />}
                            title="غايتنا"
                            description="بناء أعظم مجتمع من الخبراء، وإلهامهم للعطاء ولتمكين الأفراد والمؤسسات والمجتمعات."
                        />
                        <FeatureBox
                            className="items-start p-10 rounded-[24px] bg-[#F9FBF8]"
                            wrapperClassName="mb-6"
                            iconClassName="mb-6"
                            titleClassName="text-2xl font-medium"
                            textClassName="text-base text-start text-[#464747]"
                            icon={<PiEnvelopeDuotone className="h-16 w-16 p-3 rounded-full bg-[#32C2A1]" fill="white" />}
                            title="رسالتنا"
                            description="تقديم حلول فورية ومباشرة للأفراد والمؤسسات من خلال ربطهم بأفضل الخبراء في مختلف المجالات."
                        />
                    </FeatureBox.Container>
                </div>

                <div className="flex flex-col gap-16 mt-28 rounded-[40px] px-10 py-20 bg-[#F9FBF8]">
                    <div className="grid md:grid-cols-2 grid-cols-1 gap-16 items-center">
                        <div className="flex flex-col gap-4">
                            <Title className="md:text-2xl text-xl">الشريك الاستراتيجي</Title>
                            <Text className="md:text-xl text-lg font-normal">
                                نفخر بالشراكة مع ستديو (C.Star) كأول مستثمر وشريك استراتيجي، وندين بالفضل الكبير له في تطوير نموذجنا وتطوير أعمالنا وتنظيم شركتنا.
                            </Text>
                        </div>

                        <div className="flex justify-end">
                            <Image
                                src="/images/cstar.png"
                                alt="CStar"
                                width={250}
                                height={100}
                            />
                        </div>
                    </div>

                    <div className="flex md:flex-row flex-col gap-8 items-center">
                        <div className="flex flex-col gap-4">
                            <Title className="md:text-2xl text-xl">رسمياً</Title>
                            <Text className="md:text-xl text-lg font-normal">
                                بستن هو مشروع ريادي سعودي، حاصل على الرخصة الاستثمارية رقم (102104509276195) من وزارة الاستثمار، والسجل التجاري رقم (1009022108) من وزارة التجارة.
                            </Text>
                        </div>

                        <Image
                            src="/images/qr-code.png"
                            alt="QRCode"
                            height={205}
                            width={205}
                        />
                    </div>

                    <div className="flex md:flex-row flex-col gap-8 items-center">
                        <Title className="md:text-2xl text-xl">
                            بستن جزء من مسرعة الأعمال Go Together
                        </Title>

                        <Image
                            src="/images/go-together.svg"
                            alt="Go Together"
                            height={522}
                            width={522}
                        />
                    </div>
                </div>

                <ContactForm />
            </section>

            {query.for !== 'mobile' && <Footer />}
        </div>
    )
}
