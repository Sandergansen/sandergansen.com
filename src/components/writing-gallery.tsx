import type {WritingPost} from '@/lib/writing'
import type {Locale} from '@/content/site'
import styles from './writing-gallery.module.css'
export function WritingGallery({images,locale}:{images:NonNullable<WritingPost['gallery']>;locale:Locale}){if(!images.length)return null;return <section className={styles.gallery} aria-labelledby="article-gallery-title"><h2 id="article-gallery-title">{locale==='en'?'Images from this article':'Selle artikli pildid'}</h2><div className={styles.images}>{images.map(image=><figure key={image.src}><a href={image.src} target="_blank" rel="noreferrer" aria-label={locale==='en'?`Open ${image.alt}`:`Ava ${image.alt}`}><img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async"/></a></figure>)}</div></section>}
