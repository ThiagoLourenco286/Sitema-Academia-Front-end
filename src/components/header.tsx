import { ProfileButton } from "./profile-button";

export async function Header() {
    return (
        <div className="h-18 border-b flex justify-end px-5">
            <ProfileButton />
        </div >
    );
}
