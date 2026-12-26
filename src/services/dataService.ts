import { collection, query, orderBy, onSnapshot, doc, setDoc, deleteDoc, Timestamp, addDoc, serverTimestamp, limit, getDoc, where } from 'firebase/firestore';
import { app, db, handleFirestoreError, logFirestoreError } from '../lib/firebase';
import { Project, Testimonial, Skill, FAQ, SectionSettings, BlogPost, Blueprint } from '../types';
import { REMOVED_POSTS } from '../../api/_removed';
import { DEFAULT_SECTION_SETTINGS } from '../constants';

export const subscribeToProjects = (callback: (projects: Project[]) => void) => {
  const q = query(collection(db, 'projects'), orderBy('createdAt', 'desc'));
  return onSnapshot(q, (snapshot) => {
    const projects = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as Project));
    callback(projects);
  }, (error) => { logFirestoreError(error, 'list', 'projects'); callback([]); });
};

/** Public: visible testimonials (public submissions are approved on creation; admin can un-approve to hide). Sorted client-side so no composite index is needed. */
export const subscribeToTestimonials = (callback: (testimonials: Testimonial[]) => void) => {
  const q = query(collection(db, 'testimonials'), where('approved', '==', true));
  return onSnapshot(q, (snapshot) => {
    const testimonials = snapshot.docs
      .map(d => ({ id: d.id, ...d.data() } as Testimonial & { createdAt?: { seconds?: number } }))
      .sort((a, b) => (b.createdAt?.seconds ?? 0) - (a.createdAt?.seconds ?? 0));
    callback(testimonials);
  }, (error) => { logFirestoreError(error, 'list', 'testimonials'); callback([]); });
};

/** Admin: every testimonial, approved or pending. */
export const subscribeToAllTestimonials = (callback: (testimonials: Testimonial[]) => void) => {
  const q = query(collection(db, 'testimonials'), orderBy('createdAt', 'desc'));
  return onSnapshot(q, (snapshot) => {
    callback(snapshot.docs.map(d => ({ id: d.id, ...d.data() } as Testimonial)));
  }, (error) => { logFirestoreError(error, 'list', 'testimonials'); callback([]); });
};

export const subscribeToSkills = (callback: (skills: Skill[]) => void) => {
  const q = query(collection(db, 'skills'), orderBy('order', 'asc'));
  return onSnapshot(q, (snapshot) => {
    const skills = snapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data
      } as any as Skill;
    });
    callback(skills);
  }, (error) => { logFirestoreError(error, 'list', 'skills'); callback([]); });
};

export const saveProject = async (project: any) => {
  try {
    const { id, ...fields } = project;
    const data = {
      ...fields,
      updatedAt: serverTimestamp(),
      createdAt: id ? (fields.createdAt || serverTimestamp()) : serverTimestamp(),
    };
    if (id) {
      await setDoc(doc(db, 'projects', id), data);
    } else {
      await addDoc(collection(db, 'projects'), data);
    }
  } catch (error) {
    handleFirestoreError(error, project.id ? 'update' : 'create', `projects/${project.id || 'new'}`);
  }
};

export const deleteProject = async (id: string) => {
  try {
    await deleteDoc(doc(db, 'projects', id));
  } catch (error) {
    handleFirestoreError(error, 'delete', `projects/${id}`);
  }
};

export const saveSkill = async (skill: Partial<Skill> & { id?: string }) => {
  try {
    const { id, ...fields } = skill;
    if (id) {
      await setDoc(doc(db, 'skills', id), fields);
    } else {
      await addDoc(collection(db, 'skills'), fields);
    }
  } catch (error) {
    handleFirestoreError(error, skill.id ? 'update' : 'create', `skills/${skill.id || 'new'}`);
  }
};

export const deleteSkill = async (id: string) => {
  try {
    await deleteDoc(doc(db, 'skills', id));
  } catch (error) {
    handleFirestoreError(error, 'delete', `skills/${id}`);
  }
};

export const submitTestimonial = async (data: { name: string; role: string; company: string; content: string }) => {
  const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(data.name)}&background=4F46E5&color=FFFFFF&size=128&bold=true`;
  await addDoc(collection(db, 'testimonials'), {
    ...data,
    avatarUrl,
    approved: true, // open reviews: live instantly; admin can still edit or delete
    createdAt: serverTimestamp(),
  });
};

export const saveTestimonial = async (testimonial: any) => {
  try {
    const { id, ...fields } = testimonial;
    const data = {
      ...fields,
      approved: fields.approved === true,
      createdAt: id ? (fields.createdAt || serverTimestamp()) : serverTimestamp(),
    };
    if (id) {
      await setDoc(doc(db, 'testimonials', id), data);
    } else {
      await addDoc(collection(db, 'testimonials'), data);
    }
  } catch (error) {
    handleFirestoreError(error, testimonial.id ? 'update' : 'create', `testimonials/${testimonial.id || 'new'}`);
  }
};

export const deleteTestimonial = async (id: string) => {
  try {
    await deleteDoc(doc(db, 'testimonials', id));
  } catch (error) {
    handleFirestoreError(error, 'delete', `testimonials/${id}`);
  }
};

export const trackActivity = async (type: string, metadata: any = {}) => {
  try {
    await addDoc(collection(db, 'activity'), {
      type,
      path: window.location.pathname,
      timestamp: serverTimestamp(),
      metadata: {
        ...metadata,
        userAgent: navigator.userAgent,
        screen: `${window.innerWidth}x${window.innerHeight}`
      }
    });
  } catch (error) {
    // Fail silently for tracker to avoid UX impact
    console.error('Tracking failed', error);
  }
};

export const subscribeToActivity = (callback: (logs: any[]) => void) => {
  const q = query(collection(db, 'activity'), orderBy('timestamp', 'desc'), limit(100));
  return onSnapshot(q, (snapshot) => {
    const logs = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    callback(logs);
  });
};

export const sendContactMessage = async (email: string, message: string) => {
  try {
    await addDoc(collection(db, 'contacts'), {
      email,
      message,
      status: 'new',
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, 'create', 'contacts');
  }
};

export const subscribeToFAQs = (callback: (faqs: FAQ[]) => void) => {
  const q = query(collection(db, 'faqs'), orderBy('order', 'asc'));
  return onSnapshot(q, (snapshot) => {
    const faqs = snapshot.docs.map(d => ({ id: d.id, ...d.data() } as FAQ));
    callback(faqs);
  }, (error) => { logFirestoreError(error, 'list', 'faqs'); callback([]); });
};

export const saveFAQ = async (faq: Partial<FAQ> & { id?: string }) => {
  try {
    const { id, ...fields } = faq;
    if (id) {
      await setDoc(doc(db, 'faqs', id), fields);
    } else {
      await addDoc(collection(db, 'faqs'), fields);
    }
  } catch (error) {
    handleFirestoreError(error, faq.id ? 'update' : 'create', `faqs/${faq.id || 'new'}`);
  }
};

export const deleteFAQ = async (id: string) => {
  try {
    await deleteDoc(doc(db, 'faqs', id));
  } catch (error) {
    handleFirestoreError(error, 'delete', `faqs/${id}`);
  }
};

export const subscribeToSectionSettings = (callback: (settings: SectionSettings) => void) => {
  return onSnapshot(doc(db, 'settings', 'sections'), (snap) => {
    callback(snap.exists() ? (snap.data() as SectionSettings) : DEFAULT_SECTION_SETTINGS);
  });
};

export const saveSectionSettings = async (settings: SectionSettings) => {
  try {
    await setDoc(doc(db, 'settings', 'sections'), settings);
  } catch (error) {
    handleFirestoreError(error, 'update', 'settings/sections');
  }
};

// ---------- Blog posts ----------

export const subscribeToPosts = (callback: (posts: BlogPost[]) => void) => {
  // Card links (/blog) and article lookup (/blog/:slug) both key off
  // post.slug, so normalize it once here: trim whitespace and fall back to
  // the document ID (the daily publisher uses the slug as the doc ID).
  // Dedupe by slug so a duplicate doc can never shadow the real article.
  // On a listener error, retry a few times instead of reporting an empty
  // list — an empty list renders as "Article not found" / "No articles"
  // even when every slug is correct.
  let cancelled = false;
  let attempt = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let unsub = () => {};
  const start = () => {
    const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'));
    unsub = onSnapshot(q, (snapshot) => {
      attempt = 0;
      const seen = new Set<string>();
      const posts: BlogPost[] = [];
      for (const d of snapshot.docs) {
        const data = d.data() as BlogPost;
        const slug = (typeof data.slug === 'string' && data.slug.trim()) ? data.slug.trim() : d.id;
        if (seen.has(slug)) continue;
        seen.add(slug);
        posts.push({ ...data, id: d.id, slug });
      }
      callback(posts);
    }, (error) => {
      logFirestoreError(error, 'list', 'posts');
      if (cancelled) return;
      if (attempt < 3) {
        attempt += 1;
        timer = setTimeout(start, 1000 * attempt);
      } else {
        callback([]);
      }
    });
  };
  start();
  return () => { cancelled = true; if (timer) clearTimeout(timer); unsub(); };
};

// The Soft Clipper repository is no longer public, so older posts point at files
// that are gone. Same replacements as in api/_blog-html.ts.
const currentLinks = (text = '') => text
  .replaceAll('https://cdn.jsdelivr.net/gh/imtiazai004/Soft-Clipper@main/website/soft-clipper.svg', '/work/clipper.webp')
  .replaceAll('https://github.com/imtiazai004/Soft-Clipper/releases/latest/download/Soft-Clipper.zip', 'https://softclipper.pro/');

export const subscribeToPublishedPosts = (callback: (posts: BlogPost[]) => void) => {
  return subscribeToPosts((posts) => callback(posts.filter(p => p.published && !REMOVED_POSTS.has(p.slug))
    .map(p => ({ ...p, content: currentLinks(p.content), coverImage: currentLinks(p.coverImage) }))));
};

export const savePost = async (post: Partial<BlogPost> & { id?: string }) => {
  try {
    const { id, ...fields } = post;
    const data = {
      ...fields,
      updatedAt: serverTimestamp(),
      createdAt: id ? (fields.createdAt || serverTimestamp()) : serverTimestamp(),
    };
    if (id) {
      await setDoc(doc(db, 'posts', id), data);
    } else {
      await addDoc(collection(db, 'posts'), data);
    }
  } catch (error) {
    handleFirestoreError(error, post.id ? 'update' : 'create', `posts/${post.id || 'new'}`);
  }
};

export const deletePost = async (id: string) => {
  try {
    await deleteDoc(doc(db, 'posts', id));
  } catch (error) {
    handleFirestoreError(error, 'delete', `posts/${id}`);
  }
};

// ---------- Blueprints ----------

export const uploadBlueprintFile = async (file: File): Promise<{ fileUrl: string; fileName: string }> => {
  // Storage SDK is only needed by the admin, so load it on demand.
  const { getStorage, ref, uploadBytes, getDownloadURL } = await import('firebase/storage');
  const storageRef = ref(getStorage(app), `blueprints/${Date.now()}_${file.name}`);
  await uploadBytes(storageRef, file, {
    contentDisposition: `attachment; filename="${file.name}"`,
  });
  const fileUrl = await getDownloadURL(storageRef);
  return { fileUrl, fileName: file.name };
};

export const getBlueprint = async (id: string): Promise<Blueprint | null> => {
  const snap = await getDoc(doc(db, 'blueprints', id));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() } as Blueprint;
};

export const subscribeToBlueprints = (callback: (blueprints: Blueprint[]) => void) => {
  const q = query(collection(db, 'blueprints'), orderBy('createdAt', 'desc'));
  return onSnapshot(q, (snapshot) => {
    const blueprints = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Blueprint));
    callback(blueprints);
  }, (error) => { logFirestoreError(error, 'list', 'blueprints'); callback([]); });
};

export const saveBlueprint = async (blueprint: any) => {
  try {
    const { id, ...fields } = blueprint;
    const data = {
      ...fields,
      createdAt: id ? (fields.createdAt || serverTimestamp()) : serverTimestamp(),
    };
    if (id) {
      await setDoc(doc(db, 'blueprints', id), data);
    } else {
      await addDoc(collection(db, 'blueprints'), data);
    }
  } catch (error) {
    handleFirestoreError(error, blueprint.id ? 'update' : 'create', `blueprints/${blueprint.id || 'new'}`);
  }
};

export const deleteBlueprint = async (id: string) => {
  try {
    await deleteDoc(doc(db, 'blueprints', id));
  } catch (error) {
    handleFirestoreError(error, 'delete', `blueprints/${id}`);
  }
};

export const subscribeToContacts = (callback: (contacts: any[]) => void) => {
  const q = query(collection(db, 'contacts'), orderBy('createdAt', 'desc'));
  return onSnapshot(q, (snapshot) => {
    const contacts = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    callback(contacts);
  }, (error) => { logFirestoreError(error, 'list', 'contacts'); callback([]); });
};
