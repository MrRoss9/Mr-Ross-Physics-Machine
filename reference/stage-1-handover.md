# Stage 1 Physics online resource — handover (30 Nov 2026)

## Goal
Online textbook/workbook for SACE Stage 1 Physics. Angus teaches from it; students read along.
- Practice questions with instant feedback that targets common errors.
- Unlimited generated practice questions, by question type or by formula.
- Diagrams throughout (made by Claude or sourced from the web).
- Original content allowed; Angus will send textbook excerpts to show target style.
- LATER: "Ask Claude" concept Q&A once the Claude organisation is set up — build as a Claude artifact so it can use the `sample` capability.
- PILOT: Scientific Skills unit (Topic 0). Nothing built yet (as of 30 Nov 2026).

## Source docs (to be supplied)
- Stage 1 Physics Formula Sheet (docx)
- Stage 1 Subject Outline (docx; "possible contexts/teaching strategies" columns empty)
- "Stepping into Stage 1 Physics" transition PPT (19 slides, 60 min, pptxgenjs)

## Notation (must match formula sheet)
- Units: thin space + negative indices, no slashes: m s⁻², m s⁻¹, kg m s⁻¹, N m² C⁻². Quantity symbols italic, units upright.
- Topic 1: v = s/t, a = Δv/Δt, v = v₀ + at, s = v₀t + ½at², v² = v₀² + 2as, a = F/m. Initial velocity v₀ (never u); displacement s.
- Topic 2: I = q/t, R = V/I. Taught but not on sheet: Coulomb's law F = kq₁q₂/r², k = 8.99 × 10⁹ N m² C⁻²; resistivity ρ = RA/L.
- Topic 3: Q = mL (specific heat capacity NOT taught).
- Topic 4: W = ΔE, W = Fs, Eₖ = ½mv², Eₚ = mgh, P = W/t, P = Fv, p = mv, F = Δp/Δt. Impulse written as Δp only.
- Topic 5: f = 1/T, v = fλ. Snell's law n_i sin θ_i = n_r sin θ_r (i = incidence, r = refraction). Doppler qualitative only.
- Topic 6: α: ᴬ_Z X → ᴬ⁻⁴_Z₋₂ Y + ⁴₂α; β⁻: ᴬ_Z X → ᴬ_Z₊₁ Y + ⁰₋₁e + ν̄ₑ (n → p + e⁻ + ν̄ₑ); β⁺: ᴬ_Z X → ᴬ_Z₋₁ Y + ⁰₊₁e + νₑ (p → n + e⁺ + νₑ); γ: ᴬ_Z X* → ᴬ_Z X + nγ; E = Δmc² (masses in kg).
- Constants: g = 9.80 m s⁻², c = 3.00 × 10⁸ m s⁻¹, qₑ = −1.60 × 10⁻¹⁹ C.
- Prefixes: T, G, M, k, c, m, μ, n, p, f.
- Conventions: fraction notation (not slashes) in worked maths; forces as positive magnitudes with direction stated separately.

## Course structure (Angus's sequence)
Assessment: a test per topic, two practical reports, one SHE task (Topic 6).
0. Scientific Skills: converting units 1 & 2, rearranging equations 1 & 2, scientific notation, significant figures, practice, test.
1. Linear Motion: speed, acceleration, equations of motion, motion under gravity, forces (weight and mass, force diagrams), motion graphs (s/v/a vs t). Extension: projectile motion.
2. Electric Circuits: atoms and charges, Coulomb's law (incl. three-charge problems), potential difference, current and electron flow, resistance, resistivity, ohmic/non-ohmic, Ohm's law prac. OMIT: series/parallel analysis, power, kWh, efficiency, safety devices.
3. Heat + Energy (one unit, combined test): heat and temperature, heat transfer, work, forms of energy and transformations, Eₖ and Eₚ, conservation of energy, power and efficiency. TO CONFIRM: change of state (Q = mL), thermal expansion.
4. Momentum: momentum, change in momentum and impulse, conservation, elastic vs inelastic, collision prac. OMIT: force–time graphs.
5. Waves: longitudinal/transverse, characteristics and v = fλ, graphing transverse waves, Doppler and sonic boom; resonance, superposition, two-source interference, diffraction; EM waves, polarisation, reflection, refraction, Snell's law. OMIT: echoes, standing waves, beats, TIR.
6. Nuclear: nucleus, decay equations, half-life, induced fission, fusion, E = Δmc², ionising radiation effects and penetration, reactor components, waste storage, SHE task. OMIT: N vs Z graphs.

## Open questions
- Topic 3: include Q = mL / thermal expansion?
- Hosting: Claude artifact (needed for Ask Claude `sample`) vs Netlify.
