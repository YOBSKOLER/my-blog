<?php

namespace App\Notifications\Auth;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class ResetPasswordNotification extends Notification implements ShouldQueue
{
    use Queueable;

    public function __construct(private readonly string $token) {}

    /**
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        return ['mail'];
    }

    public function toMail(object $notifiable): MailMessage
    {
        $email = $notifiable->getEmailForPasswordReset();
        $url = rtrim((string) config('app.frontend_url'), '/')
            .'/reset-password#token='.rawurlencode($this->token)
            .'&email='.rawurlencode($email);

        return (new MailMessage)
            ->subject('Réinitialisation de votre mot de passe — Le Carnet')
            ->greeting('Bonjour,')
            ->line('Une demande de réinitialisation du mot de passe de votre compte Le Carnet a été reçue.')
            ->action('Choisir un nouveau mot de passe', $url)
            ->line('Ce lien expire dans '.config('auth.passwords.users.expire').' minutes et ne peut être utilisé qu’une seule fois.')
            ->line('Si vous n’êtes pas à l’origine de cette demande, ignorez cet e-mail. Votre mot de passe ne sera pas modifié.');
    }
}
