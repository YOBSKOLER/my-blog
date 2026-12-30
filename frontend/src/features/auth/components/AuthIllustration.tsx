type AuthIllustrationProps = Readonly<{
  variant: "login" | "register" | "forgot" | "reset" | "success";
}>;

export default function AuthIllustration({ variant }: AuthIllustrationProps) {
  return (
    <div className={`auth-illustration auth-illustration-${variant}`} aria-hidden="true">
      {variant === "login" && (
        <svg viewBox="0 0 560 300" fill="none">
          <circle cx="375" cy="138" r="108" fill="#E9B49C" />
          <path d="M0 234c84-49 151-64 221-42 76 24 116 23 193-9 56-23 100-25 146-2v119H0v-66Z" fill="#D5DCCB" />
          <path d="M0 260c103-38 178-43 260-14 85 30 177 22 300-23v75H0v-38Z" fill="#B9C7AF" />
          <path d="M48 190h76v76H48zM38 190l48-38 48 38H38Z" fill="#FFFEFA" />
          <path d="M152 177h88v91h-88zM143 177l53-47 53 47h-106Z" fill="#C44F38" />
          <path d="M174 212h16v56h-16zM211 204h18v18h-18z" fill="#EADBC7" />
          <path d="M283 192h105v77H283zM271 192l65-52 65 52H271Z" fill="#FFFEFA" />
          <path d="M304 216h19v53h-19zM347 210h22v22h-22z" fill="#55705A" />
          <path d="M420 174h84v97h-84zM409 174l53-44 53 44H409Z" fill="#A83C2A" />
          <path d="M448 213h20v58h-20z" fill="#EADBC7" />
          <path d="M14 274h535" stroke="#55705A" strokeWidth="2" strokeLinecap="round" />
          <path d="M504 269c2-49 8-82 14-109m-10 41c-20-17-28-31-29-44 16 6 28 17 35 33m-7 15c15-18 27-26 40-27-7 17-20 29-40 36" stroke="#55705A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
      {variant === "register" && (
        <svg viewBox="0 0 560 300" fill="none">
          <circle cx="292" cy="150" r="132" fill="#E9B49C" />
          <circle cx="400" cy="106" r="68" fill="#D7DFCE" />
          <path d="M158 300c12-75 57-115 135-115s123 40 135 115H158Z" fill="#C44F38" />
          <path d="M220 204c17-26 40-39 72-39s56 13 73 39l-34 96h-77l-34-96Z" fill="#FFFEFA" />
          <path d="M255 187h72l-11 51h-50l-11-51Z" fill="#A83C2A" />
          <path d="M267 129c0-43 18-70 52-70s51 27 51 70c0 37-23 62-51 62s-52-25-52-62Z" fill="#8B5138" />
          <path d="M260 127c-2-51 21-87 64-87 37 0 59 25 60 67-14-4-28-13-42-28-16 22-43 37-82 48Z" fill="#28231F" />
          <path d="M275 135c5 0 9 4 9 9s-4 9-9 9-9-4-9-9 4-9 9-9Zm68 0c5 0 9 4 9 9s-4 9-9 9-9-4-9-9 4-9 9-9Z" fill="#20211F" />
          <path d="M292 168c11 10 25 10 36 0" stroke="#FFF6EC" strokeWidth="4" strokeLinecap="round" />
          <path d="M110 298c1-57 9-91 24-117m-21 42c-19-13-29-29-29-46 19 8 32 20 39 38m-5 17c14-17 28-25 42-25-8 17-21 29-42 35" stroke="#55705A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M456 297c1-47 8-74 21-96m-18 37c-15-11-23-23-23-37 15 6 25 16 31 30m-4 18c12-13 22-19 34-19-6 13-17 22-33 27" stroke="#55705A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
      {(variant === "forgot" || variant === "reset") && (
        <svg viewBox="0 0 560 300" fill="none">
          <circle cx="284" cy="156" r="123" fill="#E9B49C" />
          <path d="M78 298c2-77 14-125 37-163m-32 71c-24-16-36-35-36-57 24 10 40 25 49 48m-5 27c18-21 35-31 53-31-10 21-26 36-53 44" stroke="#55705A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M448 298c2-65 12-105 31-138m-27 60c-20-13-30-29-30-47 20 8 33 21 41 39m-4 21c15-17 29-26 44-26-8 18-22 30-44 37" stroke="#55705A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          {variant === "forgot" ? (
            <>
              <rect x="226" y="133" width="116" height="96" rx="12" fill="#A83C2A" />
              <path d="M251 135v-22c0-19 14-34 33-34s33 15 33 34v22" stroke="#55705A" strokeWidth="13" />
              <circle cx="284" cy="176" r="9" fill="#FFFEFA" />
              <path d="M284 184v17" stroke="#FFFEFA" strokeWidth="7" strokeLinecap="round" />
              <path d="M183 246h202" stroke="#55705A" strokeWidth="2" strokeLinecap="round" />
            </>
          ) : (
            <>
              <path d="m284 79 76 29v58c0 48-29 83-76 105-47-22-76-57-76-105v-58l76-29Z" fill="#55705A" />
              <path d="m251 163 23 23 45-49" stroke="#FFFEFA" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M183 246h202" stroke="#55705A" strokeWidth="2" strokeLinecap="round" />
            </>
          )}
        </svg>
      )}
      {variant === "success" && (
        <svg viewBox="0 0 560 300" fill="none">
          <circle cx="282" cy="166" r="120" fill="#E9B49C" />
          <path d="M0 246h560v54H0z" fill="#D5DCCB" />
          <path d="M58 161h60v85H58zM50 161l38-37 38 37H50Z" fill="#FFFEFA" />
          <path d="M137 125h75v121h-75zM129 125l45-43 45 43h-90Z" fill="#55705A" />
          <path d="M228 150h70v96h-70zM220 150l43-41 43 41h-86Z" fill="#C44F38" />
          <path d="M315 113h82v133h-82zM307 113l49-46 49 46h-98Z" fill="#FFFEFA" />
          <path d="M418 159h71v87h-71zM410 159l43-41 43 41h-86Z" fill="#A83C2A" />
          <circle cx="284" cy="72" r="38" fill="#55705A" />
          <path d="m267 72 12 12 23-25" stroke="#FFFEFA" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M18 247h524" stroke="#55705A" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )}
    </div>
  );
}
