'use client';

import { useState, useEffect, useRef } from 'react';

interface Position {
  bottom: number;
  right: number;
}

interface UseDraggableOptions {
  storageKey: string;
  defaultPosition: Position;
}

export function useDraggable({ storageKey, defaultPosition }: UseDraggableOptions) {
  const [position, setPosition] = useState<Position>(defaultPosition);
  const [isDragging, setIsDragging] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const dragStartedRef = useRef(false);

  // Charger la position depuis localStorage au montage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const savedPosition = localStorage.getItem(storageKey);
        if (savedPosition) {
          setPosition(JSON.parse(savedPosition));
        }
        setIsInitialized(true);
      } catch (error) {
        console.error('Error loading position from localStorage:', error);
        setIsInitialized(true);
      }
    }
  }, [storageKey]);

  // Sauvegarder la position dans localStorage à chaque changement
  useEffect(() => {
    if (isInitialized && typeof window !== 'undefined') {
      try {
        localStorage.setItem(storageKey, JSON.stringify(position));
      } catch (error) {
        console.error('Error saving position to localStorage:', error);
      }
    }
  }, [position, isInitialized, storageKey]);

  // Gestionnaires d'événements pour le déplacement
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    dragStartedRef.current = true;
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    e.preventDefault();
    setIsDragging(true);
    dragStartedRef.current = true;
  };

  // Effet pour gérer le déplacement
  useEffect(() => {
    const handleMove = (clientX: number, clientY: number) => {
      if (!isDragging) return;

      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      
      // Calculer la position en pourcentage de la taille de l'écran
      const newRight = Math.max(0, Math.min(95, (viewportWidth - clientX) / viewportWidth * 100));
      const newBottom = Math.max(0, Math.min(95, (viewportHeight - clientY) / viewportHeight * 100));

      setPosition({ bottom: newBottom, right: newRight });
    };

    const handleMouseMove = (e: MouseEvent) => {
      handleMove(e.clientX, e.clientY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!e.touches[0]) return;
      handleMove(e.touches[0].clientX, e.touches[0].clientY);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      // Réinitialiser le flag de déplacement après un court délai
      setTimeout(() => {
        dragStartedRef.current = false;
      }, 100);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('touchmove', handleTouchMove, { passive: false });
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchend', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  // Gestionnaire de clic
  const handleClick = (callback: () => void) => (e: React.MouseEvent) => {
    if (dragStartedRef.current) {
      e.preventDefault();
      return;
    }
    callback();
  };

  return {
    position,
    isDragging,
    handleMouseDown,
    handleTouchStart,
    handleClick,
    wasDragging: dragStartedRef.current
  };
}