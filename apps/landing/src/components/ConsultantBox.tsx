import { PiPlus } from 'react-icons/pi'
import { FeatureBox } from './FeatureBox'
import { Accordion, Alert, Button, cn, Input, MultiSelect, Select, Text, Title } from 'rizzui'
import { AccountSwitcher, type AccountSwitcherProps } from './AccountSwitcher'
import Image from 'next/image'
import { Controller, useForm } from 'react-hook-form'
import { ConsultantForm, consultantFormSchema } from '@/utils/validations'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { sendRequest } from '@bas10/utils'
import toast from 'react-hot-toast'
import { Element } from 'react-scroll'

const accordionQuestions = [
    {
        title: 'كيف يمكنني التسجيل كخبير في منصة بستن؟',
        content: 'يمكنك التسجيل كخبير عن طريق خيار "التسجيل كبستاني"، ثم ملء النموذج المطلوب وتقديم المستندات اللازمة للتحقق من هويتك ومؤهلاتك.',
    },
    {
        title: 'ماهي المجالات التي يمكنني تقديم الاستشارات فيها؟',
        content: 'يمكنك تقديم الاستشارات في المجالات التي تمتلك فيها الخبرة والمعرفة الكافية. تأكد من تحديد مجالك العام وتخصصاتك بوضوح عند التسجيل.',
    },
    {
        title: 'كيف يمكنني تحديد أوقات تواجدي لتقديم الجلسات؟',
        content: 'يمكنك تحديد أوقات تواجدك من خلال لوحة التحكم الخاصة بك على المنصة، حيث يمكنك اختيار الأوقات المتاحة لك وتحديثها بشكل مستمر.',
    },
    {
        title: 'ماهو العائد المالي الذي أحصل عليه من الجلسات؟',
        content: 'يحصل البستاني على نسبة معينة من العائد المالي لكل جلسة، يتم بيانها في الاتفاقية المرسلة والمعتمدة بين الطرفين، وقد تختلف باختلاف حالات الخبرة والشعبية والنشاط في المنصة والعروض الخاصة.',
    },
    {
        title: 'هل يمكنني تقديم جلسات بالمجان؟',
        content: 'نعم وبكل سرور، يمكنك تقديم جلسات بالمجان إذا رغبت في ذلك كجزء كجزء من استراتيجيتك لبناء قاعدة عملاء وزيادة الانتشا، أو كبادرة من عطائك المجتمعي وزكاة علمك، وسنسعد بمشاركتك هذا العمل الخيري، حيث إن كل جلسة يقابلها تكلفة تقنية وبشرية من قبل المنصة.',
    },
    {
        title: 'ماذا إذا لم تسر الجلسة على ما يرام لسبب تقني؟',
        content: 'في حال حدوث مشكلة تقنية، يمكنك التواصل مع فريق الدعم الفني لحل المشكلة فورًا، وفي حال عدم حل المشكلة يجب إعادة جدولة الوقت المتبقي من الجلسة للباذر، أو يتم استرداد القيمة الموازية له للباذر.',
    },
    {
        title: 'ماذا إذا لم تسر الجلسة على ما يرام بسبب عدم رضى الباذر؟',
        content: 'إذا لم يكن الباذر راضيًا، رغم محاولاتك لرفع مستوى رضاه، يعطى الخيار باسترداد قيمة الجلسة أو إعادة جدولة الجلسة معك أو مع بستاني آخر.',
    },
    {
        title: 'هل توفر المنصة دعماً فنياً في حال واجهتني أي مشكلة؟',
        content: 'نعم، توفر منصة بستن دعمًا فنيًا مستمرًا للخبراء والمستخدمين. يمكنك التواصل مع فريق الدعم في أي وقت لحل أي مشكلة قد تواجهها.',
    },
    {
        title: 'هل يمكن أن أستفيد من المنصة كـ "باذر" كذلك؟',
        content: 'نعم، وهذا هو السلوك الطبيعي للشخصية الإيجابية، فأنت وإن كنت خبيرًا في مجالك، إلا أنك تتطلع لتنمية أفكارك وحل مشكلاتك في مجالات أخرى مختلفة من مجالات العمل أو الحياة، أو ربما الحصول على استشارة في مجالك من خبير آخر لتعزيز خبرتك أو تقوية فكرتك. وفي هذه الحالة سبكون عليك التبديل ببساطة من حسابك كبستاني إلى حسابك كباذر عبر الخيار المخصص لذلك في صفحتك الشخصية.',
    }
]

export const ConsultantBox = ({ type, onSwitch }: AccountSwitcherProps) => {
    const {
        control,
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<ConsultantForm>({
        resolver: zodResolver(consultantFormSchema),
    })

    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [isSuccess, setIsSuccess] = useState<boolean>(false)

    const onSubmit = async (data: ConsultantForm) => {
        setIsLoading(true)
        const { error } = await sendRequest<{ message: 'success' }>({
            method: 'POST',
            url: '/api/contact?type=consultant',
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

                <FeatureBox.Container className="grid-cols-1 md:grid-cols-2 gap-6">
                    <FeatureBox
                        className="bg-[#F4F7F3] px-10 pt-12 justify-between"
                        wrapperClassName="m-0"
                        textClassName="text-center text-base md:text-lg font-normal"
                        description="انضم إلى مجتمع بستن (بستن) وكن جزءًا من منصة تربطك بالمستخدمين الباحثين عن استشارات سريعة وفعّالة في مجالك، تسأل لماذا؟"
                    >
                        <Image
                            src="/images/Frame-539.png"
                            alt="Customer Box 1"
                            height={275}
                            width={275}
                        />
                    </FeatureBox>

                    <FeatureBox
                        className="bg-[#F4F7F3] px-10 pb-12 items-center"
                        wrapperClassName="m-0 mb-3 w-full justify-between"
                        textClassName="text-start text-sm md:text-base font-normal"
                        titleClassName="text-start text-lg md:text-xl font-medium"
                        title="وسع دائرة تأثيرك"
                        description="بستن تتيح لك الوصول إلى جمهور واسع من المستخدمين الذين يبحثون عن خبراء في مختلف المجالات."
                        iconClassName="flex justify-center"
                        icon={
                            <Image
                                src="/images/666293.png"
                                alt="Customer Box 2"
                                height={275}
                                width={275}
                            />
                        }
                    />

                    <FeatureBox
                        className="bg-[#F4F7F3] px-10 pt-12 justify-between"
                        wrapperClassName="m-0 mb-3 w-full"
                        textClassName="text-start text-sm md:text-base font-normal"
                        titleClassName="text-start text-lg md:text-xl font-medium"
                        title="عزز قوتك ومصداقيتك"
                        description="من خلال تقديم جلسات متكررة واستشارات قيمة، يمكنك بناء سمعة قوية كمحترف وخبير في مجالك."
                    >
                        <Image
                            src="/images/Frame-547.png"
                            alt="Customer Box 3"
                            height={500}
                            width={500}
                        />
                    </FeatureBox>

                    <FeatureBox
                        className="bg-[#F4F7F3] px-10 pt-12 justify-between"
                        wrapperClassName="m-0 mb-3 w-full"
                        textClassName="text-start text-sm md:text-base font-normal"
                        titleClassName="text-start text-lg md:text-xl font-medium"
                        title="بستن على كيفك!"
                        description="حدد أوقات تواجدك في بستانك واستقبل الطلبات بما يتناسب مع جدولك الزمني، أو بتفعيل الإتاحة الفورية متى علقت في زحمة سير أو فرغت من شغلك بشكل مفاجئ."
                    >
                        <Image
                            src="/images/Frame-402.png"
                            alt="Customer Box 4"
                            height={275}
                            width={275}
                        />
                    </FeatureBox>

                    <FeatureBox
                        className="bg-[#F4F7F3] px-10 pt-12 justify-between"
                        wrapperClassName="m-0 mb-3 w-full"
                        textClassName="text-start text-sm md:text-base font-normal"
                        titleClassName="text-start text-lg md:text-xl font-medium"
                        title="عائد مادي إضافي"
                        description="اكسب دخلًا إضافيًا مقابل تقديم استشاراتك وخبراتك، وقد يكون يومًا ما هو دخلك الأساسي!"
                    >
                        <Image
                            src="/images/Frame-404.png"
                            alt="Customer Box 5"
                            height={275}
                            width={275}
                        />
                    </FeatureBox>

                    <FeatureBox
                        className="bg-[#F4F7F3] px-10 pt-12 justify-between"
                        wrapperClassName="m-0 mb-3 w-full"
                        textClassName="text-start text-sm md:text-base font-normal"
                        titleClassName="text-start text-lg md:text-xl font-medium"
                        title="طور علاقاتك ومهاراتك"
                        description="من خلال التعامل مع مستخدمين مختلفين، يمكنك توسيع معارفك وتطوير مهاراتك الشخصية والمهنية."
                    >
                        <Image
                            src="/images/Frame-403.png"
                            alt="Customer Box 6"
                            height={275}
                            width={275}
                        />
                    </FeatureBox>
                </FeatureBox.Container>

                <div className="bg-[#F4F7F3] rounded-2xl mt-16 px-5">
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

                <Element name="consultant-contact" className="mt-16 flex md:flex-row md:gap-24 flex-col gap-12 bg-[#00C1A1] rounded-[40px] p-12">
                    <div className="flex-1 flex-grow">
                        <Title className="text-2xl md:text-3xl text-white">
                            احجز بستانك الآن!
                        </Title>

                        {!isSuccess ? (
                            <form
                                onSubmit={handleSubmit(onSubmit)}
                                className="mt-10 space-y-6"
                            >
                                <Input
                                    {...register('email')}
                                    type="email"
                                    name="email"
                                    placeholder="بريدك الإلكتروني"
                                    error={errors?.email?.message}
                                    errorClassName="text-red-600"
                                    labelClassName="text-sm md:text-base font-medium text-white"
                                    inputClassName="border-transparent bg-[#FAFFFE] md:py-7 md:px-6 py-5 px-4 rounded-2xl"
                                />

                                <Input
                                    {...register('name')}
                                    type="text"
                                    name="name"
                                    placeholder="اسمك الثنائي"
                                    error={errors?.name?.message}
                                    errorClassName="text-red-600"
                                    labelClassName="text-sm md:text-base font-medium text-white"
                                    inputClassName="border-transparent bg-[#FAFFFE] md:py-7 md:px-6 py-5 px-4 rounded-2xl"
                                />

                                <Controller
                                    control={control}
                                    name="categories"
                                    render={({ field: { value, onChange } }) => (
                                        <MultiSelect
                                            placeholder="المجالات"
                                            options={[
                                                { label: 'الأعمال', value: 'الأعمال' },
                                                { label: 'التسويق', value: 'التسويق' },
                                                { label: 'القيادة', value: 'القيادة' },
                                                { label: 'التقنية', value: 'التقنية' },
                                                { label: 'الصحة', value: 'الصحة' },
                                                { label: 'التعليم', value: 'التعليم' },
                                                { label: 'الفنون', value: 'الفنون' },
                                                { label: 'التطوع', value: 'التطوع' },
                                                { label: 'القانون', value: 'القانون' },
                                                { label: 'الإعلام', value: 'الإعلام' },
                                                { label: 'الأسرة', value: 'الأسرة' },
                                                { label: 'الهوايات', value: 'الهوايات' },
                                            ]}
                                            optionCheckBox={false}
                                            value={value}
                                            onChange={onChange}
                                            error={errors?.categories?.message}
                                            errorClassName="text-red-600"
                                            labelClassName="text-sm md:text-base font-medium text-white"
                                            selectClassName="border-transparent bg-[#FAFFFE] py-5 px-4 rounded-2xl border-none"
                                            dropdownClassName="bg-white border-none"
                                            searchClassName="font-alexandria"
                                            selectedOptionClassName="font-alexandria"
                                            searchable={true}
                                            searchPlaceHolder="إبحث"
                                        />
                                    )}
                                />

                                <Input
                                    {...register('specialities')}
                                    type="text"
                                    name="specialities"
                                    placeholder="التخصص (مثال: محتوى مرئي - قيادة إعلامية - رقمي إداري - إعلام مرئي - كتابة إبداعية)"
                                    error={errors?.specialities?.message}
                                    errorClassName="text-red-600"
                                    labelClassName="text-sm md:text-base font-medium text-white"
                                    inputClassName="border-transparent bg-[#FAFFFE] md:py-7 md:px-6 py-5 px-4 rounded-2xl"
                                />

                                <Input
                                    {...register('phone')}
                                    type="text"
                                    name="phone"
                                    placeholder="رقم الهاتف"
                                    error={errors?.phone?.message}
                                    errorClassName="text-red-600"
                                    labelClassName="text-sm md:text-base font-medium text-white"
                                    inputClassName="border-transparent bg-[#FAFFFE] md:py-7 md:px-6 py-5 px-4 rounded-2xl"
                                />

                                <Input
                                    {...register('linkedin')}
                                    type="text"
                                    name="linkedin"
                                    placeholder="رابط لينكدإن الخاص بك"
                                    error={errors?.linkedin?.message}
                                    errorClassName="text-red-600"
                                    labelClassName="text-sm md:text-base font-medium text-white"
                                    inputClassName="border-transparent bg-[#FAFFFE] md:py-7 md:px-6 py-5 px-4 rounded-2xl"
                                />

                                <Controller
                                    control={control}
                                    name="interest"
                                    render={({ field: { value, onChange } }) => (
                                        <Select
                                            placeholder="ما مدى اهتمامك لتقديم خدماتك عبر بستن؟"
                                            options={[
                                                { label: 'مهتم للانضمام كبستانيّ فور إطلاق المنصة', value: 1 },
                                                { label: '⁠مهتم، ولكن قد انضم في فترة لاحقة من إطلاق المنصة', value: 0 }
                                            ]}
                                            value={value}
                                            onChange={onChange}
                                            getOptionDisplayValue={(option) => (
                                                <span className="font-alexandria">{option.label}</span>
                                            )}
                                            error={errors?.interest?.message}
                                            errorClassName="text-red-600"
                                            labelClassName="text-sm md:text-base font-medium text-white"
                                            selectClassName="border-transparent bg-[#FAFFFE] md:py-7 md:px-6 py-5 px-4 rounded-2xl border-none"
                                            dropdownClassName="bg-white border-none"
                                        />
                                    )}
                                />

                                <Button
                                    type="submit"
                                    size="lg"
                                    className="w-full rounded-full bg-white border-white text-[#00C1A1] hover:text-white"
                                    variant="solid"
                                    isLoading={isLoading}
                                >
                                    إرسال
                                </Button>
                            </form>
                        ) : (
                            <Alert color="success" variant="flat" className="mt-3">
                                <Text>
                                    شكرًا لاهتمامك بالانضمام إلى مجتمع البستانيين!
                                    نؤمن بأن خبرتك ستكون إضافة قيّمة هنا، وبأن تجربتك ستكون مميزة معنا.
                                    ترقب المزيد قريبًا بإذن الله.
                                </Text>
                            </Alert>
                        )}
                    </div>

                    <div className="flex-1 flex-grow text-white">
                        <Title className="md:text-2xl text-xl leading-relaxed">
                            سعداء جدًا بك وبرغبتك بالانطلاق معنا في رحلة ممتعة عصرية وذكية لمشاركة الخبرة ونقل المعرفة.
                        </Title>

                        <Text className="mt-10 text-base md:text-lg font-normal">
                            حيث أننا نسعى لتقديم أفضل الخبرات المتاحة في مجتمعاتنا، فاسمح لنا بأداء واجب المراجعة لنموذج تقديمك قبل أن نتشرف باعتماده، ومن ثم انضمامك للنخبة الأولى من قائمة بستانيينا المستعدين لتقديم خدماتهم فور الإطلاق،
                        </Text>

                        <Text className="mt-7 text-base md:text-lg font-normal">
                            وانضم النخبة الأولى من بستانيينا عند الإطلاق، لتبدأ رحلتك الممتعة والعصرية والذكية في مشاركة معرفتك وخبراتك مع العالم.
                        </Text>
                    </div>
                </Element>
            </div>
        </section>
    )
}
