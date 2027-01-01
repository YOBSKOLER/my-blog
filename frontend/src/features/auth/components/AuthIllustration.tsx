import Image from "next/image";

type AuthIllustrationProps = Readonly<{
  variant: "login" | "register" | "forgot" | "reset" | "success";
}>;

export default function AuthIllustration({ variant }: AuthIllustrationProps) {
  return (
    <div
      className={`auth-illustration auth-illustration-${variant}`}
      aria-hidden="true"
    >
      {variant === "login" && (
        <Image
          src="/illustration/ville_connexion.png"
          alt=""
          width={400}
          height={260}
        />
      )}
      {variant === "register" && (
        <Image
          src="/illustration/femme_inscription.png"
          alt=""
          width={400}
          height={260}
        />
      )}
      {variant === "forgot" && (
        <Image src="/illustration/cadenas.svg" alt="" width={400} height={260} />
      )}
      {variant === "reset" && (
        <Image src="/illustration/avion.svg" alt="" width={400} height={260} />
      )}
      {variant === "success" && (
        <Image src="/illustration/succes.svg" alt="" width={400} height={260} />
      )}
    </div>
  );
}
