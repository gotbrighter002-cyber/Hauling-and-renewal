import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function HaulingLandingPage() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Hero */}
      <section className="relative bg-black text-white">
        <img
          src="https://images.unsplash.com/photo-1581578731548-c64695cc6952"
          alt="Hauling truck"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="relative max-w-6xl mx-auto px-6 py-32">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Fast & Reliable Hauling and Removal
          </motion.h1>
          <p className="max-w-xl text-lg mb-8">
            Junk removal, cleanouts, and hauling services for homes and businesses.
            Same‑day service available.
          </p>
          <Button size="lg" className="rounded-2xl">Get a Free Quote</Button>
        </div>
      </section>

      {/* Services */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-semibold mb-10">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {["Junk Removal", "Home & Garage Cleanouts", "Construction Debris"].map((s) => (
            <Card key={s} className="rounded-2xl shadow-sm">
              <CardContent className="p-6">
                <h3 className="text-xl font-medium mb-2">{s}</h3>
                <p className="text-sm text-gray-600">
                  Professional hauling with responsible disposal and recycling.
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-semibold mb-10">Recent Jobs</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {["1558611848-73f7eb4001a1", "1597002973883-7c1c27f4f0e4", "1523413651479-597eb2da0ad6"].map((id) => (
              <img
                key={id}
                src={`https://images.unsplash.com/photo-${id}`}
                className="rounded-2xl object-cover h-64 w-full"
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold mb-4">Need It Gone Today?</h2>
          <p className="mb-8">Call or book online for fast, affordable hauling.</p>
          <Button size="lg" variant="secondary" className="rounded-2xl">Call Now</Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-gray-400 py-6 text-center text-sm">
        © 2025 Hauling & Removal Services. All rights reserved.
      </footer>
    </div>
  );
}
