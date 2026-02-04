import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from "@/lib/auth"
import { prisma } from '@/lib/prisma'
import cloudinary from '@/lib/cloudinary'

export async function GET() {
  try {
    const services = await prisma.service.findMany({
      orderBy: { order: 'asc' }
    })
    return NextResponse.json(services)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch services' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions)
  
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const formData = await request.formData()
    const title = formData.get('title') as string
    const arabicTitle = formData.get('arabicTitle') as string
    const description = formData.get('description') as string
    const image = formData.get('image') as File

    let imageUrl = ''
    
    if (image && (image as any).size > 0) {
      try {
        const bytes = await image.arrayBuffer()
        const buffer = Buffer.from(bytes)
        
        const uploadResult = await new Promise((resolve, reject) => {
          const uploadStream = cloudinary.uploader.upload_stream(
            { folder: 'barozkhan/services', resource_type: 'image' },
            (error, result) => {
              if (error) reject(error)
              else resolve(result)
            }
          )
          uploadStream.end(buffer)
        })
        
        imageUrl = (uploadResult as any).secure_url
      } catch (err) {
        console.error('Cloudinary upload failed (POST):', err)
        // keep imageUrl as empty string and continue, but log error for debugging
      }
    }

    const orderVal = parseInt((formData.get('order') as string) || '0', 10)
    const activeRaw = String(formData.get('active') ?? 'true')
    const active = activeRaw === 'on' || activeRaw === 'true' || activeRaw === '1' || activeRaw === 'yes'

    const service = await prisma.service.create({
      data: {
        title,
        arabicTitle,
        description,
        // DB requires a non-null icon field; use empty string for now since frontend uses image/title/description
        icon: '',
        imageUrl,
        order: Number.isNaN(orderVal) ? 0 : orderVal,
        active
      }
    })

    return NextResponse.json(service)
  } catch (error) {
    console.error('Error creating service:', error)
    const message = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json({ error: 'Failed to create service', details: message }, { status: 500 })
  }
}
