import { schoolName } from '../data/school'
import type { Student } from './student'

async function loadImage(path: string) {
  const image = new Image()
  image.src = path
  await image.decode()
  return image
}

export async function createCardRenderer(canvas: HTMLCanvasElement) {
  const [photo, seal, title] = await Promise.all([
    loadImage('/images/campus.webp'), loadImage('/emblem.svg'), loadImage('/images/wordmark.webp'),
    document.fonts.ready,
  ])
  const ctx = canvas.getContext('2d')!
  const ink = '#241d28'
  const red = '#b82132'
  const wash = ctx.createLinearGradient(0,0,1140,0)
  wash.addColorStop(0,'#fffaf5')
  wash.addColorStop(.53,'#fffaf5ed')
  wash.addColorStop(1,'#fffaf51e')
  return (student: Student | null) => {
    ctx.drawImage(photo,0,0,1200,675)
    ctx.fillStyle = wash
    ctx.fillRect(0,0,1200,675)
    ctx.drawImage(seal,64,58,118,118)
    ctx.drawImage(title,201,69,344,76)
    ctx.fillStyle = ink
    ctx.font = 'bold 21px serif'
    ctx.letterSpacing = '3px'
    ctx.fillText('GENSOKYO UNIVERSITY',202,175,340)
    ctx.fillStyle = red
    ctx.fillRect(64,216,510,3)
    ctx.font = 'bold 42px serif'
    ctx.fillText('幻想乡大学 · 纪念学生证',65,297)
    ctx.font = 'bold 59px sans-serif'
    ctx.fillStyle = ink
    ctx.fillText(student?.name ?? '新同学',64,408,715)
    ctx.font = '36px sans-serif'
    ctx.fillText(student ? schoolName(student.school)! : '等待入学',66,481)
    ctx.font = '28px monospace'
    ctx.fillText(student?.number ?? 'GS-0000000',66,538)
    ctx.fillStyle = red
    ctx.fillRect(0,583,1200,92)
    ctx.fillStyle = 'white'
    ctx.font = '25px sans-serif'
    ctx.fillText('东方 Project 同人纪念 · 非有效证件',64,638)
    ctx.font = '27px serif'
    ctx.fillText('TOUHOU.EDU.KG',865,638,274)
    ctx.lineWidth = 2
    ctx.strokeStyle = '#cfaf84'
    ctx.strokeRect(18,18,1164,639)
    ctx.letterSpacing = '0px'
    canvas.setAttribute('aria-label', student
      ? ['纪念学生证',student.name,schoolName(student.school),student.number].join('，')
      : '纪念学生证样张')
  }
}
