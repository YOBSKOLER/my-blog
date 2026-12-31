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
        <img src="/illustration/ville_connexion.png" alt="Login Illustration" />
      )}
      {variant === "register" && (
        <img
          src="/illustration/femme_inscription.png"
          alt="register Illustration"
        />
      )}
      {variant === "forgot" && (
        <img src="/illustration/cadenas.svg" alt="forgot Illustration" />
      )}
      {variant === "reset" && (
        <img src="/illustration/avion.svg" alt="reset Illustration" />
      )}
      {variant === "success" && (
        <img src="/illustration/success.svg" alt="success Illustration" />
      )}
    </div>
  );
}
