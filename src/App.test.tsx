import { render, screen } from '@testing-library/react'
import App from './App'
import { describe, expect, it } from 'vitest'

describe('App', () => {
    it('renders the application heading', () => {
        render(<App />)

        expect(
            screen.getByRole('heading', {
                name: 'Communication Type Questionnaire'
            })
        ).toBeInTheDocument()
    })
})
