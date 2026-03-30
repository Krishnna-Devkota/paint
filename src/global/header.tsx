import Image from "next/image";
import Container from "./container";

export default function Header() {
    return (
        <header className="sticky top-2 z-50 w-full h-16 bg-transparent text-nav-color flex items-center justify-center ">
            <Container className="flex items-center justify-between h-full w-full">
                <section className="flex items-center gap-2">
                    <Image src="/logo/DeevesPaint.png" alt="Logo" width={150} height={150} />
                </section>
                <section>
                    <ul className="flex items-center gap-6 font-nav-text text-3xl">
                        <li>about</li>
                        <li>colors</li>
                        <li>contact</li>
                    </ul>
                </section>
            </Container>
        </header>
    );
}