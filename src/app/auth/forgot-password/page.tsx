import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Separator } from "@/src/components/ui/separator";
import Link from "next/link";

export default function ForgotPasswordPage() {
    return (
        <form action="" className="space-y-4">
            <div className="space-y-1" >
                <Label htmlFor="email">E-mail</Label>
                <Input type="email" name="email" id="email" />
            </div>

            <Separator />

            <Button className="w-full" type="submit" variant={"secondary"}>
                Recuperar senha
            </Button>

            <Button className="w-full" variant={"link"} size={"sm"} asChild>
                <Link href={"/auth/sign-in"}>Em vez disso, faça login</Link>
            </Button>
        </form>
    )
}   