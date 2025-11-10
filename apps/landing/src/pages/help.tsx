import { GetServerSideProps } from 'next';

export default function Page() {
    return null;
}

export const getServerSideProps: GetServerSideProps = async () => {
    return {
        redirect: {
            destination: 'https://wa.me/+966536284819',
            permanent: false,
        },
    };
};
