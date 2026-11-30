import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { Loader2, Rocket, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useState } from 'react'
import { sendTelegramMessage } from '@/lib/telegram'
import { portfolioData } from '@/data/portfolio'

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(3, 'Subject must be at least 3 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
})

type ContactFormData = z.infer<typeof contactSchema>

export function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    setSubmitError(false)
    const sent = await sendTelegramMessage(data)
    if (!sent) {
      setSubmitError(true)
      return
    }
    setIsSubmitted(true)
    reset()
    setTimeout(() => setIsSubmitted(false), 5000)
  }

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center py-10 sm:py-16 text-center"
      >
        <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center mb-4 sm:mb-6 shadow-xl shadow-purple-500/20">
          <Rocket className="h-8 w-8 sm:h-10 sm:w-10 text-white" />
        </div>
        <h3 className="text-lg sm:text-2xl font-bold mb-2">Message sent successfully 🚀</h3>
        <p className="text-muted-foreground">
          Thank you for reaching out. I'll get back to you soon.
        </p>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {submitError && (
        <div className="flex items-start gap-2 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive-foreground">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            Something went wrong sending your message. Please email me directly at{' '}
            <a href={`mailto:${portfolioData.contact.email}`} className="underline font-medium">
              {portfolioData.contact.email}
            </a>
            .
          </span>
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Input
          id="name"
          label="Name"
          placeholder="Your name"
          error={errors.name?.message}
          {...register('name')}
        />
        <Input
          id="email"
          label="Email"
          type="email"
          placeholder="your@email.com"
          error={errors.email?.message}
          {...register('email')}
        />
      </div>
      <Input
        id="subject"
        label="Subject"
        placeholder="What's this about?"
        error={errors.subject?.message}
        {...register('subject')}
      />
      <Textarea
        id="message"
        label="Message"
        placeholder="Tell me about your project..."
        error={errors.message?.message}
        {...register('message')}
      />
      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto" magnetic>
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            Send Message
          </>
        )}
      </Button>
    </form>
  )
}
