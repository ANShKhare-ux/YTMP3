/**
 * SonicWave Audio & Media Engineering Knowledge Base
 * Original technical reference guides on codecs, spectral forensics, metadata, and media containers.
 */

export const ENGINEERING_GUIDES = [
  {
    slug: 'mp3-320kbps-vs-128kbps-spectral-analysis',
    category: 'Forensics',
    readTime: '6 min read',
    publishedAt: '2026-11-18',
    updatedAt: '2026-12-09',
    author: 'Ansh Khare',
    title: 'How to Spot Fake 320 kbps MP3s: Psychoacoustic Cutoffs & Spectral Analysis',
    metaTitle: 'How to Spot Fake 320 kbps MP3s: Spectral Forensics Guide | SonicWave',
    metaDescription: 'Learn how MP3 psychoacoustic low-pass filters work at 128k, 192k, and 320k CBR, why upscaling creates a 16 kHz frequency shelf, and how to inspect files locally.',
    canonical: 'https://ytmp-3-five.vercel.app/guides/mp3-320kbps-vs-128kbps-spectral-analysis',
    summary: 'Container headers only state how an audio file was last saved—not its acoustic source. Spectral cutoff inspection reveals whether a 320 kbps MP3 was encoded from a lossless master or padded from a 128 kbps stream.',
    sections: [
      {
        heading: 'Why Container Bitrate Headers Mislead Listeners',
        paragraphs: [
          'Every MPEG-1 Layer III frame carries a 4-bit bitrate index in its 32-bit sync header. When an encoder writes a file at 320 kbps Constant Bitrate (CBR), that header honestly reports 320 kbps regardless of what audio data was fed into the encoder.',
          'If someone takes a 128 kbps stream and passes it back through LAME or FFmpeg with -b:a 320k, the resulting file expands by 2.5x on disk and displays 320 kbps in every media player. Yet no acoustic detail above the original 128 kbps cutoff can ever be reconstructed.'
        ]
      },
      {
        heading: 'Understanding Encoder Low-Pass Filters',
        paragraphs: [
          'Perceptual audio encoders allocate scarce bits to the human ear\'s most sensitive range (roughly 100 Hz to 14 kHz) by applying an aggressive low-pass filter near the upper boundary of the target bitrate. Fewer high-frequency MDCT coefficients mean smaller quantization error in the audible midrange.',
          'When inspecting an averaged FFT spectrum or spectrogram from 0 Hz to the 22.05 kHz Nyquist limit of a 44.1 kHz signal, each standard bitrate leaves a distinct visual shelf:'
        ],
        table: {
          headers: ['Nominal Format / Profile', 'Typical Cutoff Shelf', 'Visual Spectral Signature'],
          rows: [
            ['128 kbps MP3 / AAC', '15.8 – 16.2 kHz', 'Flat brick-wall horizontal cutoff right around 16 kHz'],
            ['192 kbps MP3 (CBR)', '18.3 – 18.8 kHz', 'Sharp energy drop near 18.5 kHz with subtle aliasing gaps'],
            ['V0 VBR (~245 kbps avg)', '19.3 – 19.8 kHz', 'Variable upper contour peaking just below 20 kHz'],
            ['320 kbps MP3 (LAME CBR)', '19.8 – 20.5 kHz', 'Clean sustain across 16–20 kHz, gentle roll-off above 20 kHz'],
            ['Lossless FLAC / WAV (44.1 kHz)', '22.05 kHz (Nyquist)', 'Continuous harmonic decay up to 22 kHz where instrument energy exists']
          ]
        }
      },
      {
        heading: 'Running a Local Spectral Audit Without Cloud Uploads',
        paragraphs: [
          'You can inspect any local MP3, FLAC, or WAV directly inside your browser using the SonicWave Audio Inspector tool. By computing a Hann-windowed 2048-point Fast Fourier Transform across multiple mid-track windows, the analyzer measures where energy drops below -62 dB relative to the track\'s spectral peak.',
          'Always verify across acoustic or percussive passages containing cymbals, hi-hats, or bowed strings. A quiet ambient piano piece naturally lacks energy above 12 kHz even in an uncompressed 24-bit studio WAV master, whereas cymbal transients expose brick-wall encoding shelves immediately.'
        ]
      },
      {
        heading: 'Inspecting Frames via FFmpeg & FFprobe',
        paragraphs: [
          'Engineers who prefer terminal workflows can verify codec framing, sample format, and generate a PNG spectrogram directly using local FFmpeg tools:'
        ],
        code: 'ffprobe -v error -show_entries stream=codec_name,sample_rate,bit_rate,channels -of default=noprint_wrappers=1 track.mp3\nffmpeg -i track.mp3 -lavfi showspectrumpic=s=1280x640:legend=1 spectrogram.png'
      }
    ]
  },
  {
    slug: 'opus-aac-flac-wav-codec-comparison',
    category: 'Audio Codecs',
    readTime: '7 min read',
    publishedAt: '2026-11-22',
    updatedAt: '2026-12-09',
    author: 'Ansh Khare',
    title: 'Opus vs. AAC vs. MP3 vs. FLAC vs. WAV: Technical Codec & Archival Guide',
    metaTitle: 'Opus vs AAC vs MP3 vs FLAC vs WAV Comparison | SonicWave',
    metaDescription: 'Deep technical comparison of Opus, AAC-LC, MP3, FLAC, and PCM WAV codecs: psychoacoustic efficiency, generation loss, DAW workflow support, and direct stream copy.',
    canonical: 'https://ytmp-3-five.vercel.app/guides/opus-aac-flac-wav-codec-comparison',
    summary: 'Choosing the right audio format depends on whether your target is hardware compatibility, archival bit-accuracy, or avoiding double lossy transcoding.',
    sections: [
      {
        heading: 'Lossy Perceptual Codecs Compared',
        paragraphs: [
          'Modern web video platforms rarely store audio in MP3. Instead, streaming media delivery relies on Opus (RFC 6716) inside WebM/Matroska containers and AAC-LC (ISO/IEC 14496-3) inside MP4/M4A containers. Both algorithms achieve perceptual transparency at roughly half the bitrate required by legacy MPEG-1 Layer III.',
          'Opus combines SILK linear prediction for speech with CELT MDCT transform coding for music, operating natively at a 48 kHz internal clock. At 128–160 kbps VBR, Opus routinely outperforms 192 kbps MP3 in blind ABX listening tests—especially on transient percussion and stereo imaging.'
        ]
      },
      {
        heading: 'Why Re-Encoding Lossy to Lossy Degrades Audio',
        paragraphs: [
          'Converting an already-compressed 128 kbps AAC or 160 kbps Opus stream into a new MP3 introduces generation loss. Each perceptual encoder models masking thresholds independently, compounding quantization noise, pre-echo smearing around snare hits, and phase shifts across sub-bands.',
          'When your playback hardware supports M4A/AAC natively (iOS, macOS, Android, modern Windows players, and car head units), extracting the source audio with direct stream copy (-c:a copy) preserves 100% of the upstream audio frames in under one second with zero CPU transcode degradation.'
        ],
        table: {
          headers: ['Codec / Container', 'Compression Model', 'Metadata Standard', 'Recommended Use Case'],
          rows: [
            ['M4A (AAC-LC Stream Copy)', 'Lossy MDCT + TNS', 'MP4 iTunes Atoms (covr)', 'Fastest extraction with zero re-encoding loss'],
            ['MP3 (libmp3lame 320k)', 'Legacy Lossy Sub-band/MDCT', 'ID3v2.3 / ID3v2.4 (APIC)', 'Legacy stereos, DJ USBs, universal hardware'],
            ['FLAC (.flac)', 'Lossless Linear Prediction', 'Vorbis Comments + PICTURE', 'Bit-exact archival library (~50% smaller than WAV)'],
            ['WAV (.wav)', 'Uncompressed Linear PCM', 'RIFF INFO (Limited artwork)', 'DAW multitrack timeline editing (Ableton, FL Studio)']
          ]
        }
      },
      {
        heading: 'FLAC vs. WAV for Production and Archiving',
        paragraphs: [
          'Both FLAC and uncompressed PCM WAV reconstruct sample-identical PCM waveforms during playback. FLAC achieves 40% to 55% file size reduction through lossless linear predictive coding (LPC) and Rice residual encoding, plus embeds an MD5 checksum of the decoded audio stream in its STREAMINFO header.',
          'Reserve uncompressed WAV for active digital audio workstation (DAW) scratch timelines where instant random-access disk reads matter, and store completed archival stems or sample libraries in FLAC to save storage while keeping embedded Vorbis cover art and checksum verification.'
        ]
      }
    ]
  },
  {
    slug: 'id3v2-metadata-album-art-architecture',
    category: 'Metadata',
    readTime: '6 min read',
    publishedAt: '2026-11-28',
    updatedAt: '2026-12-09',
    author: 'Ansh Khare',
    title: 'Inside ID3v2.4, Vorbis Comments & MP4 Atoms: How Audio Tags Work',
    metaTitle: 'ID3v2.4, Vorbis Comments & MP4 Cover Art Architecture | SonicWave',
    metaDescription: 'Understand how ID3v2 headers, syncsafe integers, APIC cover frames, Vorbis metadata blocks, and MP4 covr atoms store song tags and artwork across platforms.',
    canonical: 'https://ytmp-3-five.vercel.app/guides/id3v2-metadata-album-art-architecture',
    summary: 'Cross-platform audio libraries fail to display titles or album covers when encoders mismatch ID3v2 text encodings, syncsafe frame lengths, or JPEG MIME headers.',
    sections: [
      {
        heading: 'How ID3v2 Headers Precede MPEG Audio Frames',
        paragraphs: [
          'Unlike original ID3v1 tags appended as a fixed 128-byte block at the end of an MP3 file, ID3v2 sits at byte 0 before the first MPEG audio sync word. A 10-byte header begins with the ASCII signature "ID3", two version bytes (for example 0x03 0x00 for ID3v2.3 or 0x04 0x00 for ID3v2.4), a flags byte, and a 28-bit syncsafe integer.',
          'Syncsafe integers intentionally leave the most significant bit of every byte set to zero (0xxxxxxx) so tag bytes never accidentally trigger an MP3 player\'s 11-bit 0xFFE frame sync detector while scanning for audio.'
        ]
      },
      {
        heading: 'Essential Frames and Why Compatibility Breaks',
        paragraphs: [
          'Inside the tag body, each metadata field occupies a 4-character frame ID followed by its payload size and encoding flag. Standard frames include TIT2 (Track Title), TPE1 (Lead Artist), TALB (Album), TDRC (Recording Time), and APIC (Attached Picture).',
          'Many embedded automotive stereos and older Windows Explorer builds correctly decode UTF-16 ID3v2.3 frames yet ignore UTF-8 ID3v2.4 tags. Meanwhile, FFmpeg defaults to ID3v2.4 unless explicitly instructed via -id3v2_version 3.'
        ],
        code: '# Write universal UTF-16 ID3v2.3 tags plus cover art with FFmpeg\nffmpeg -i audio.mp3 -i cover.jpg -map 0:a -map 1:v -c copy -id3v2_version 3 -metadata:s:v title="Album cover" -metadata:s:v comment="Cover (front)" tagged.mp3'
      },
      {
        heading: 'Vorbis Comments in FLAC and iTunes Atoms in M4A',
        paragraphs: [
          'FLAC and Ogg/Opus reject ID3 entirely in favor of UTF-8 key=value Vorbis Comment blocks paired with a dedicated METADATA_BLOCK_PICTURE (Block Type 6) structure holding raw PNG or JPEG bytes alongside pixel dimensions and color depth.',
          'MP4 and M4A containers store metadata inside hierarchical ISO Base Media File Format boxes along the path moov -> udta -> meta -> ilst, using 4-byte atoms such as ©nam (Title), ©ART (Artist), and covr (Cover Image). Understanding these container rules prevents corrupted tags when automating large audio archives.'
        ]
      }
    ]
  },
  {
    slug: 'ffmpeg-muxing-faststart-dash-streams',
    category: 'Containers',
    readTime: '6 min read',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-09',
    author: 'Ansh Khare',
    title: 'Understanding DASH Split Streams, Container Muxing & MP4 Faststart',
    metaTitle: 'DASH Split Streams, FFmpeg Muxing & MP4 Faststart | SonicWave',
    metaDescription: 'How adaptive video platforms split 1080p video and audio into separate DASH streams, how FFmpeg multiplexes tracks losslessly, and why moov atom faststart enables instant seeking.',
    canonical: 'https://ytmp-3-five.vercel.app/guides/ffmpeg-muxing-faststart-dash-streams',
    summary: 'High-definition web video above 720p is almost never stored as one pre-merged file; adaptive DASH players fetch separate video and audio tracks that must be multiplexed cleanly.',
    sections: [
      {
        heading: 'Why 1080p+ Video and Audio Are Delivered Separately',
        paragraphs: [
          'Modern adaptive streaming relies on MPEG-DASH and HLS manifests so a player can switch video resolution mid-playback from 480p to 1080p without interrupting or re-downloading the audio track. Video streams (H.264/AVC, VP9, AV1) sit at separate CDN endpoints from audio streams (AAC, Opus).',
          'Simple single-URL fetchers can only access legacy progressive streams capped at 720p or 360p. Achieving crisp 1080p or 4K video requires pulling the elementary video and audio tracks independently and multiplexing them into a single synchronized container.'
        ]
      },
      {
        heading: 'Lossless Container Multiplexing (-c copy)',
        paragraphs: [
          'Multiplexing (muxing) is fundamentally different from transcoding. Rather than decoding H.264 pixels into raw RGB frames and re-compressing them—which takes minutes of CPU time and degrades detail—a muxer interleaves existing compressed packets with aligned presentation timestamps (PTS/DTS).'
        ],
        code: 'ffmpeg -i video_1080p.mp4 -i audio_best.m4a -c copy -movflags +faststart output_1080p.mp4'
      },
      {
        heading: 'Why -movflags +faststart Matters for Seeking and Streaming',
        paragraphs: [
          'During single-pass MP4 writing, FFmpeg does not know the final byte offsets of every video frame until encoding finishes, so it appends the moov index atom at the very end of the file after the huge mdat media payload.',
          'Without faststart, web browsers and HTTP 206 byte-range players must download the entire file—or issue extra tail-range requests—just to read the track duration and seek index. Passing -movflags +faststart executes a fast second pass that relocates the moov atom to the front of the file, enabling instant playback startup and scrubbing.'
        ]
      }
    ]
  },
  {
    slug: 'personal-media-archiving-and-open-formats',
    category: 'Archiving',
    readTime: '5 min read',
    publishedAt: '2026-12-05',
    updatedAt: '2026-12-09',
    author: 'Ansh Khare',
    title: 'Digital Preservation, Creative Commons Audio & Clean Local Archiving',
    metaTitle: 'Digital Preservation & Open-Format Media Archiving Guide | SonicWave',
    metaDescription: 'Best practices for lawful offline archiving of Creative Commons audio, public-domain lectures, podcasts, and personal project backups using open containers and checksums.',
    canonical: 'https://ytmp-3-five.vercel.app/guides/personal-media-archiving-and-open-formats',
    summary: 'Links rot, platforms reorganize catalogs, and creator channels disappear. Building a lawful personal archive requires open containers, normalized filenames, and deterministic metadata.',
    sections: [
      {
        heading: 'Lawful Offline Preservation & Fair Use Boundaries',
        paragraphs: [
          'Academic researchers, podcasters, musicians working with Creative Commons CC-BY stems, and educators regularly preserve publicly licensed lectures, oral histories, and their own backup recordings for offline study. Respecting copyright boundaries starts with verifying licensing terms before saving any third-party media.',
          'Always prefer open, non-DRM distribution sources—such as Bandcamp artist downloads, Internet Archive collections, Wikimedia Commons audio, and Creative Commons channels—where rights holders explicitly grant offline storage and remix permissions.'
        ]
      },
      {
        heading: 'Choosing Archival Containers That Outlive Proprietary Apps',
        paragraphs: [
          'Proprietary offline caches locked inside streaming mobile apps vanish whenever an account closes, a subscription lapses, or a device resets. Storing lawful personal archives in open, standard formats such as FLAC, PCM WAV, and standard H.264/AAC MP4 guarantees any media player built 20 years from now can still decode your library.',
          'Adopt consistent directory naming (Artist/Year - Album/01 - Track Title.flac) and keep sidecar SHA-256 checksum manifests alongside archival folders so silent disk bit-rot can be detected early.'
        ],
        code: '# Generate reproducible SHA-256 verification checksums for an archive folder (PowerShell)\nGet-ChildItem -File | Get-FileHash -Algorithm SHA256 | Format-Table Hash, Path -AutoSize'
      }
    ]
  }
];
