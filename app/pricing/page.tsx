'use client'

import Link from 'next/link'
import { DashboardLayout } from '@/components/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { mockPricingPlans } from '@/lib/mock-data'
import { Check, X, Zap } from 'lucide-react'

export default function PricingPage() {
  const features = [
    { name: 'Student Information System', plans: [true, true, true] },
    { name: 'Basic Fee Management', plans: [true, true, true] },
    { name: 'Payment Gateways (Razorpay, PayU)', plans: [true, true, true] },
    { name: 'AI ChatGPT Assistant', plans: [true, true, true] },
    { name: 'Custom Report Cards', plans: [false, true, true] },
    { name: 'Timetable Substitution Manager', plans: [false, true, true] },
    { name: 'Real-time GPS Tracking', plans: [false, true, true] },
    { name: 'Biometric Attendance System', plans: [false, false, true] },
    { name: 'Multi-Campus Hub', plans: [false, false, true] },
    { name: 'Website Management', plans: [false, false, true] },
    { name: 'Priority Support', plans: [false, false, true] },
    { name: 'API Access', plans: [false, false, true] },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-card">
        <div className="flex h-16 items-center px-6">
          <Link href="/" className="font-bold text-lg">
            Studybase Pro
          </Link>
        </div>
      </header>

      <main>
        {/* Pricing Header */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h1>
            <p className="text-xl text-muted-foreground">
              Choose the perfect plan for your institution. Scale as you grow.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {mockPricingPlans.map((plan, idx) => (
              <Card
                key={idx}
                className={`relative transition-all hover:shadow-lg ${
                  plan.highlighted ? 'md:scale-105 border-primary/50 shadow-lg' : ''
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-4xl">{plan.icon}</span>
                    <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  </div>
                  <div className="mb-4">
                    <span className="text-4xl font-bold">₹{plan.price}</span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <Button
                    className="w-full"
                    variant={plan.highlighted ? 'default' : 'outline'}
                  >
                    Get Started
                  </Button>
                  <div className="space-y-3">
                    {plan.features.map((feature, fidx) => (
                      <div key={fidx} className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-green-600" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Feature Comparison */}
          <Card>
            <CardHeader>
              <CardTitle>Detailed Feature Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-semibold">Feature</th>
                      <th className="text-center py-3 px-4 font-semibold">Base</th>
                      <th className="text-center py-3 px-4 font-semibold">Standard</th>
                      <th className="text-center py-3 px-4 font-semibold">Premium</th>
                    </tr>
                  </thead>
                  <tbody>
                    {features.map((feature, idx) => (
                      <tr key={idx} className="border-b hover:bg-muted/50 transition-colors">
                        <td className="py-3 px-4 text-sm">{feature.name}</td>
                        <td className="text-center py-3 px-4">
                          {feature.plans[0] ? (
                            <Check className="h-5 w-5 text-green-600 mx-auto" />
                          ) : (
                            <X className="h-5 w-5 text-muted-foreground mx-auto" />
                          )}
                        </td>
                        <td className="text-center py-3 px-4">
                          {feature.plans[1] ? (
                            <Check className="h-5 w-5 text-green-600 mx-auto" />
                          ) : (
                            <X className="h-5 w-5 text-muted-foreground mx-auto" />
                          )}
                        </td>
                        <td className="text-center py-3 px-4">
                          {feature.plans[2] ? (
                            <Check className="h-5 w-5 text-green-600 mx-auto" />
                          ) : (
                            <X className="h-5 w-5 text-muted-foreground mx-auto" />
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* FAQ Section */}
        <section className="bg-muted/30 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  q: 'Can I upgrade my plan anytime?',
                  a: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.',
                },
                {
                  q: 'What payment methods do you accept?',
                  a: 'We accept credit cards, debit cards, net banking, and bank transfers through our integrated payment gateways.',
                },
                {
                  q: 'Is there a free trial?',
                  a: 'Yes, we offer a 14-day free trial for all plans. No credit card required to start.',
                },
                {
                  q: 'Do you offer bulk discounts?',
                  a: 'Yes, for institutions with large user bases, we provide custom pricing. Contact our sales team.',
                },
                {
                  q: 'What happens to my data if I cancel?',
                  a: 'Your data is yours. We provide a 30-day grace period to export all data before deletion.',
                },
                {
                  q: 'Is there a setup fee?',
                  a: 'No setup fees. We help you get started for free and offer migration assistance.',
                },
              ].map((faq, idx) => (
                <div key={idx} className="bg-background border rounded-lg p-6">
                  <h3 className="font-bold mb-2">{faq.q}</h3>
                  <p className="text-muted-foreground">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="bg-card border rounded-lg p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Institution?</h2>
            <p className="text-muted-foreground mb-8">
              Join thousands of schools and colleges using Studybase Pro
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="/dashboard">
                <Button size="lg" className="gap-2">
                  <Zap className="h-4 w-4" />
                  Get Started Free
                </Button>
              </Link>
              <Button variant="outline" size="lg">
                Schedule Demo
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
