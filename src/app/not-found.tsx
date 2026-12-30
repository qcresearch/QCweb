import { PageTitle } from "@/components/sections/PageTitle";
import { Container } from "@/components/ui/Container";
import { LineButton } from "@/components/ui/LineButton";

export default function NotFound() {
  return (
    <>
      <PageTitle title="Page not found" lede="The page you asked for does not exist or has moved." />
      <Container className="flex justify-center pb-section pt-12">
        <div className="w-[240px]">
          <LineButton href="/" rule="border-purple">Back to home</LineButton>
        </div>
      </Container>
    </>
  );
}
