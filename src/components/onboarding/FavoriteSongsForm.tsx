import React from 'react';
import { Formik, Form, FieldArray } from 'formik';
import { Input, Button } from '../common';
import { favoriteSongsSchema } from '../../utils/schemas';
import type { Song } from '../../redux/slices/onboardingSlice';
import { motion } from 'framer-motion';
import { FaTrash } from 'react-icons/fa';

interface FavoriteSongsFormProps {
  initialValues: { songs: Song[] };
  onSubmit: (values: any) => void;
}

export const FavoriteSongsForm: React.FC<FavoriteSongsFormProps> = ({
  initialValues,
  onSubmit,
}) => {
  return (
    <Formik
      initialValues={initialValues}
      validationSchema={favoriteSongsSchema}
      onSubmit={onSubmit}
    >
      {({ errors, touched, values, handleChange, handleBlur }) => (
        <Form className="space-y-6">
          <FieldArray name="songs">
            {({ push, remove }) => (
              <div className="space-y-4">
                {values.songs.map((song, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="p-4 border-2 border-slate-200 rounded-lg hover:border-primary transition-colors"
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-2xl">🎵</span>
                      <span className="font-semibold text-slate-700">Song {index + 1}</span>
                      {values.songs.length > 1 && (
                        <button
                          type="button"
                          onClick={() => remove(index)}
                          className="text-danger hover:text-danger/80 text-sm font-medium transition-colors flex items-center gap-1"
                        >
                          <FaTrash size={12} />
                          Remove
                        </button>
                      )}
                    </div>

                    <div className="space-y-3">
                      <Input
                        name={`songs[${index}].title`}
                        type="text"
                        placeholder="Song title"
                        value={song.title}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={
                          touched.songs?.[index]?.title
                            ? (errors.songs?.[index] as any)?.title
                            : undefined
                        }
                      />

                      <Input
                        name={`songs[${index}].artist`}
                        type="text"
                        placeholder="Artist name"
                        value={song.artist}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={
                          touched.songs?.[index]?.artist
                            ? (errors.songs?.[index] as any)?.artist
                            : undefined
                        }
                      />
                    </div>
                  </motion.div>
                ))}

                <button
                  type="button"
                  onClick={() => push({ id: Date.now().toString(), title: '', artist: '' })}
                  className="w-full py-3 border-2 border-dashed border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-all"
                >
                  + Add Song
                </button>
              </div>
            )}
          </FieldArray>

          <Button type="submit" fullWidth size="lg" className="mt-8">
            Continue
          </Button>
        </Form>
      )}
    </Formik>
  );
};
