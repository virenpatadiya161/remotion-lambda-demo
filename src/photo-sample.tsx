import {
  AbsoluteFill,
  Composition,
  Img,
  registerRoot,
  staticFile,
  useCurrentFrame
} from 'remotion'

type PhotoProps = {
  title: string
  subtitle: string
  photos: string[]
}

const fps = 30
const framesPerPhoto = 3 * fps

function Slideshow ({ title, subtitle, photos }: PhotoProps) {
  const frame = useCurrentFrame()
  const photo = photos[Math.floor(frame / framesPerPhoto)]

  return (
    <AbsoluteFill style={{ backgroundColor: '#171411', color: 'white' }}>
      {photo && (
        <Img
          key={photo}
          src={staticFile(photo)}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      )}
      <AbsoluteFill
        style={{
          justifyContent: 'flex-end',
          padding: 48,
          fontFamily: 'Nirmala UI, Arial, sans-serif',
          background: 'linear-gradient(transparent 45%, rgba(0, 0, 0, 0.85))'
        }}
      >
        <div style={{ fontSize: 58, fontWeight: 700 }}>{title}</div>
        <div style={{ fontSize: 32, marginTop: 12 }}>{subtitle}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  )
}

function Root () {
  return (
    <Composition
      id='PhotoSample'
      component={Slideshow}
      width={720}
      height={1280}
      fps={fps}
      durationInFrames={framesPerPhoto}
      defaultProps={{ title: 'My photo story', subtitle: '', photos: [] }}
      calculateMetadata={({ props }) => ({
        durationInFrames: Math.max(1, props.photos.length) * framesPerPhoto
      })}
    />
  )
}

registerRoot(Root)
