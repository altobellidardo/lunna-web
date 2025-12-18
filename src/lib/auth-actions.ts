'use server'

import { authClient } from './auth-client'
import { headers } from 'next/headers'

export async function getSession () {
  try {
    return await authClient.getSession({
      fetchOptions: {
        headers: await headers()
      }
    })
  } catch (error) {
    return {
      data: null,
      error: 'Connection failed'
    }
  }
}
