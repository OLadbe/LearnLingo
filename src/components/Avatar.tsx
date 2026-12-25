import { useState } from 'react';

export const Avatar = ({ src, name }: { src?: string; name: string }) => {
  const [failed, setFailed] = useState(false);
  return src && !failed ? (
    <img className="avatar" src={src} alt={name} onError={() => setFailed(true)} />
  ) : (
    <span className="avatar avatar-initial" role="img" aria-label={name}>
      {name.charAt(0)}
    </span>
  );
};
