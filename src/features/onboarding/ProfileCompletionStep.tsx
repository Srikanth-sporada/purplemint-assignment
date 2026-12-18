import { useRef, useState } from 'react';
import { Avatar } from '@astryxdesign/core/Avatar';
import { Banner } from '@astryxdesign/core/Banner';
import { Button } from '@astryxdesign/core/Button';
import { Dialog, DialogHeader } from '@astryxdesign/core/Dialog';
import { HStack } from '@astryxdesign/core/HStack';
import { Icon } from '@astryxdesign/core/Icon';
import { Text } from '@astryxdesign/core/Text';
import { TextInput } from '@astryxdesign/core/TextInput';
import { VStack } from '@astryxdesign/core/VStack';
import { Crop, Plus, User } from '@phosphor-icons/react';
import type { CreatorProfile } from '../../shared/types';

interface ProfileCompletionStepProps {
  initialProfile: CreatorProfile;
  onComplete: (profile: CreatorProfile) => void;
  onBack: () => void;
}

const TAKEN_USERNAMES = new Set(['admin', 'taken', 'creators', 'support']);

export function ProfileCompletionStep({
  initialProfile,
  onComplete,
}: ProfileCompletionStepProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [firstName, setFirstName] = useState(initialProfile.firstName);
  const [lastName, setLastName] = useState(initialProfile.lastName);
  const [username, setUsername] = useState(initialProfile.username);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(
    initialProfile.avatarUrl
  );
  const [pendingCropUrl, setPendingCropUrl] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [cropError, setCropError] = useState<string | null>(null);
  const [usernameError, setUsernameError] = useState<string | null>(null);

  const cleanUsername = username.trim().toLowerCase().replace(/[^a-z0-9._-]/g, '');
  const fullName = `${firstName} ${lastName}`.trim();
  const isValid =
    firstName.trim().length > 0 &&
    lastName.trim().length > 0 &&
    cleanUsername.length >= 3 &&
    !TAKEN_USERNAMES.has(cleanUsername);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
      setUploadError('Invalid file format. Please upload a PNG, JPG, or WebP image.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setUploadError('File is too large. Maximum size is 5MB.');
      return;
    }
    setUploadError(null);
    setCropError(null);
    setPendingCropUrl(URL.createObjectURL(file));
  };

  const handleSaveCrop = (simulateFailure = false) => {
    if (simulateFailure) {
      setCropError('Upload failed while saving cropped photo. Please try again.');
      return;
    }
    if (pendingCropUrl) {
      setAvatarUrl(pendingCropUrl);
    }
    setPendingCropUrl(null);
    setCropError(null);
  };

  const handleUsernameChange = (next: string) => {
    setUsername(next);
    const normalized = next.trim().toLowerCase();
    if (TAKEN_USERNAMES.has(normalized)) {
      setUsernameError(`"${normalized}" is already taken. Try another username.`);
    } else {
      setUsernameError(null);
    }
  };

  const handleContinue = () => {
    if (TAKEN_USERNAMES.has(cleanUsername)) {
      setUsernameError(`"${cleanUsername}" is already taken. Try another username.`);
      return;
    }
    onComplete({
      ...initialProfile,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      username: cleanUsername,
      avatarUrl,
    });
  };

  return (
    <>
      <VStack gap={5} padding={6} align="center" width="100%">
        <VStack gap={1} align="center" width="100%">
          <Text type="display-3" as="h2" weight="bold" justify="center">
            Complete your profile
          </Text>
          <Text color="secondary" justify="center" size="sm">
            This is how fans will see you.
          </Text>
        </VStack>

        <VStack gap={2} align="center" width="100%">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            hidden
            onChange={handleFileChange}
          />
          {avatarUrl ? (
            <>
              <Avatar
                name={fullName}
                alt="Profile photo"
                src={avatarUrl}
                size={96}
                tooltip={false}
                onClick={() => fileInputRef.current?.click()}
              />
              <Button
                label="Replace Photo"
                variant="ghost"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
              />
            </>
          ) : (
            <VStack
              align="center"
              justify="center"
              style={{ position: 'relative', width: 90, height: 90 }}
            >
              <Button
                label="Upload profile photo"
                variant="secondary"
                isIconOnly
                icon={<Icon icon={User} size="lg" color="secondary" />}
                onClick={() => fileInputRef.current?.click()}
                style={{
                  width: 90,
                  height: 90,
                  borderRadius: '9999px',
                }}
              />
              <VStack
                align="center"
                justify="center"
                style={{
                  position: 'absolute',
                  right: 0,
                  bottom: 0,
                  width: 24,
                  height: 24,
                  borderRadius: '9999px',
                  backgroundColor: 'var(--color-background-inverted)',
                  pointerEvents: 'none',
                }}
              >
                <Plus size={12} weight="bold" color="var(--color-background-surface)" />
              </VStack>
            </VStack>
          )}

          {uploadError && (
            <Banner
              status="error"
              collapsible={false}
              isDismissable
              title={uploadError}
              onDismiss={() => setUploadError(null)}
            />
          )}
        </VStack>

        <HStack gap={3} width="100%" align="start">
          <TextInput
            label="First Name"
            placeholder="First name"
            size="lg"
            value={firstName}
            width="100%"
            onChange={setFirstName}
          />
          <TextInput
            label="Last Name"
            placeholder="Last name"
            size="lg"
            value={lastName}
            width="100%"
            onChange={setLastName}
          />
        </HStack>

        <VStack gap={2} width="100%" align="center">
          <TextInput
            label="Username"
            placeholder="Choose a username"
            size="lg"
            value={username}
            width="100%"
            status={
              usernameError
                ? { type: 'error', message: usernameError }
                : undefined
            }
            onChange={handleUsernameChange}
          />
          <Text size="sm" color="secondary" justify="center">
            creators.app/{cleanUsername || 'username'}
          </Text>
        </VStack>

        <Button
          label="Continue"
          variant="primary"
          size="lg"
          width="100%"
          isDisabled={!isValid}
          onClick={handleContinue}
        />
      </VStack>

      <Dialog
        isOpen={pendingCropUrl !== null}
        onOpenChange={(open) => {
          if (!open) setPendingCropUrl(null);
        }}
        purpose="form"
        width={420}
      >
        <VStack gap={4}>
          <DialogHeader
            title="Crop profile photo"
            onOpenChange={(open) => {
              if (!open) setPendingCropUrl(null);
            }}
          />
          {cropError && (
            <Banner
              status="error"
              collapsible={false}
              isDismissable
              title={cropError}
              onDismiss={() => setCropError(null)}
            />
          )}
          <VStack gap={3} align="center" padding={4}>
            <Avatar
              name={fullName}
              src={pendingCropUrl ?? undefined}
              size={128}
              tooltip={false}
            />
            <HStack gap={2} align="center">
              <Icon icon={Crop} size="sm" color="secondary" />
              <Text size="sm" color="secondary">
                Centered 1:1 square crop
              </Text>
            </HStack>
          </VStack>
          <HStack justify="between" width="100%">
            <Button
              label="Simulate failure"
              variant="ghost"
              size="sm"
              onClick={() => handleSaveCrop(true)}
            />
            <HStack gap={2}>
              <Button
                label="Cancel"
                variant="secondary"
                onClick={() => setPendingCropUrl(null)}
              />
              <Button
                label="Save Photo"
                variant="primary"
                onClick={() => handleSaveCrop(false)}
              />
            </HStack>
          </HStack>
        </VStack>
      </Dialog>
    </>
  );
}
